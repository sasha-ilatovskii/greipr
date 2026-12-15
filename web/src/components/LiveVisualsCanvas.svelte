<script lang="ts">
  import { onMount } from "svelte";
  import {
    FRAGMENT_SHADER_SRC,
    VERTEX_SHADER_SRC,
  } from "@/visuals/liveShaders";

  interface Props {
    mode: number;
    values: [number, number, number, number];
    sourceNorm: number;
    hitSeq: number;
    active?: boolean;
  }

  let {
    mode = 0,
    values = [0.5, 0.5, 0.5, 0.5],
    sourceNorm = 0.5,
    hitSeq = 0,
    active = true,
  }: Props = $props();

  let canvasEl = $state<HTMLCanvasElement | null>(null);
  let fallback2d = $state(false);

  // Imperative animation state (outside Svelte reactivity for 60fps zero-GC loop)
  let targetMode = 0;
  let modeA = 0;
  let modeB = 0;
  let mixT = 0;
  let transitioning = false;

  let targetVals: [number, number, number, number] = [0.5, 0.5, 0.5, 0.5];
  let smoothVals: [number, number, number, number] = [0.5, 0.5, 0.5, 0.5];
  let targetSrc = 0.5;
  let smoothSrc = 0.5;
  let lagVal = 0.5;
  let energy = 0.15;
  let prevHitSeq = -1;

  // Sync incoming reactive props into imperative target state
  $effect(() => {
    const nextMode = Math.max(0, Math.min(7, Math.floor(mode)));
    if (nextMode !== targetMode) {
      if (!transitioning) {
        modeA = targetMode;
        modeB = nextMode;
        mixT = 0;
        transitioning = true;
      } else {
        // Snap current dominant side and dissolve smoothly to newest target
        modeA = mixT > 0.5 ? modeB : modeA;
        modeB = nextMode;
        mixT = 0;
      }
      targetMode = nextMode;
      energy = Math.min(1, energy + 0.42);
    }
  });

  $effect(() => {
    let deltaSum = 0;
    for (let i = 0; i < 4; i++) {
      const v = Number.isFinite(values[i]) ? Math.max(0, Math.min(1, values[i])) : 0.5;
      deltaSum += Math.abs(v - targetVals[i]);
      targetVals[i] = v;
    }
    const s = Number.isFinite(sourceNorm) ? Math.max(0, Math.min(1, sourceNorm)) : 0.5;
    deltaSum += Math.abs(s - targetSrc) * 0.6;
    targetSrc = s;

    if (deltaSum > 0.004) {
      energy = Math.min(1, energy + Math.min(0.45, deltaSum * 2.4));
    }
  });

  $effect(() => {
    if (prevHitSeq !== -1 && hitSeq !== prevHitSeq) {
      energy = Math.min(1, energy + 0.35);
    }
    prevHitSeq = hitSeq;
  });

  function compileShader(
    gl: WebGLRenderingContext,
    type: number,
    src: string,
  ): WebGLShader | null {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn("[LiveVisuals] Shader compile error:", gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  onMount(() => {
    const canvas = canvasEl;
    if (!canvas) return;

    // Sync initial mode cleanly without dissolve on mount
    modeA = Math.max(0, Math.min(7, Math.floor(mode)));
    modeB = modeA;
    targetMode = modeA;
    mixT = 0;
    transitioning = false;

    const gl =
      (canvas.getContext("webgl2", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "low-power",
      }) as WebGLRenderingContext | null) ||
      (canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "low-power",
      }) as WebGLRenderingContext | null);

    if (!gl) {
      fallback2d = true;
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
    if (!vs || !fs) {
      fallback2d = true;
      return;
    }

    const prog = gl.createProgram();
    if (!prog) {
      fallback2d = true;
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn("[LiveVisuals] Program link error:", gl.getProgramInfoLog(prog));
      fallback2d = true;
      return;
    }

    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const locPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(locPos);
    gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uModeA = gl.getUniformLocation(prog, "u_modeA");
    const uModeB = gl.getUniformLocation(prog, "u_modeB");
    const uMix = gl.getUniformLocation(prog, "u_mix");
    const uVals = gl.getUniformLocation(prog, "u_vals");
    const uSrc = gl.getUniformLocation(prog, "u_src");
    const uLag = gl.getUniformLocation(prog, "u_lag");
    const uEnergy = gl.getUniformLocation(prog, "u_energy");
    const uDither = gl.getUniformLocation(prog, "u_dither");

    let width = 1;
    let height = 1;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      // Cap DPR at 1.5 so Bayer dither cells stay crisp & mobile GPU stays cool at 60fps
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const nextW = Math.max(1, Math.round(rect.width * dpr));
      const nextH = Math.max(1, Math.round(rect.height * dpr));
      if (nextW !== width || nextH !== height) {
        width = nextW;
        height = nextH;
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    resize();
    const ro =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    ro?.observe(canvas);

    let rafId = 0;
    let destroyed = false;
    let lastTs = performance.now();
    let simTime = 0;

    const frame = (ts: number) => {
      if (destroyed) return;
      rafId = requestAnimationFrame(frame);

      if (!active || document.hidden) {
        lastTs = ts;
        return;
      }

      const dt = Math.min(0.06, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;

      // Smooth parameter damping
      const lerpFast = 1 - Math.exp(-dt * 12);
      const lerpLag = 1 - Math.exp(-dt * 2.4);
      for (let i = 0; i < 4; i++) {
        smoothVals[i] += (targetVals[i] - smoothVals[i]) * lerpFast;
      }
      smoothSrc += (targetSrc - smoothSrc) * lerpFast;
      lagVal += (smoothVals[0] - lagVal) * lerpLag;

      // Energy decays gently back toward calm idle breathing
      energy = Math.max(0, energy - dt * 0.42);
      simTime += dt * (0.55 + energy * 1.15);

      // Bayer dither-dissolve crossfade (~680ms)
      if (transitioning) {
        mixT += dt / 0.68;
        if (mixT >= 1) {
          modeA = modeB;
          mixT = 0;
          transitioning = false;
        }
      }

      // Crisp ~4.5px CSS dither grid regardless of screen DPI
      const ditherCellPx = Math.max(4, Math.round(dpr * 2));

      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uTime, simTime);
      gl.uniform1f(uModeA, modeA);
      gl.uniform1f(uModeB, modeB);
      gl.uniform1f(uMix, transitioning ? mixT : 0);
      gl.uniform4f(
        uVals,
        smoothVals[0],
        smoothVals[1],
        smoothVals[2],
        smoothVals[3],
      );
      gl.uniform1f(uSrc, smoothSrc);
      gl.uniform1f(uLag, lagVal);
      gl.uniform1f(uEnergy, energy);
      gl.uniform1f(uDither, ditherCellPx);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  });
</script>

<div class="visuals-host" class:fallback={fallback2d} aria-hidden="true">
  {#if !fallback2d}
    <canvas bind:this={canvasEl} class="visuals-canvas"></canvas>
  {/if}
</div>

<style>
  .visuals-host {
    position: absolute;
    inset: 0;
    z-index: 1;
    overflow: hidden;
    pointer-events: none;
    background: var(--stage-bg);
  }

  .visuals-host::after {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    background-image:
      linear-gradient(to bottom, var(--stage-bg) 0%, transparent var(--vis-fade)),
      linear-gradient(to top, var(--stage-bg) 0%, transparent var(--vis-fade)),
      linear-gradient(to right, var(--stage-bg) 0%, transparent var(--vis-fade)),
      linear-gradient(to left, var(--stage-bg) 0%, transparent var(--vis-fade));
  }

  .visuals-host.fallback {
    background-image: radial-gradient(
      circle,
      rgba(192, 254, 4, 0.14) 1px,
      transparent 1px
    );
    background-size: 14px 14px;
  }

  .visuals-canvas {
    display: block;
    width: 100%;
    height: 100%;
    opacity: 0.2;
    image-rendering: pixelated;
  }
</style>
