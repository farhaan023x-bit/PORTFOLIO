"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useCanHover } from "@/lib/motion";

interface PortraitShaderProps {
  src: string;
  containerRef: RefObject<HTMLElement | null>;
}

const VERTEX_SHADER = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  v_uv.y = 1.0 - v_uv.y;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision mediump float;
uniform sampler2D u_tex;
uniform vec2 u_mouse;
uniform vec2 u_vel;
uniform float u_energy;
uniform float u_time;
uniform vec2 u_aspect;
uniform vec4 u_rect;
varying vec2 v_uv;

vec4 sampleContained(vec2 screenUv) {
  vec2 texUv = (screenUv - u_rect.xy) / u_rect.zw;
  if (texUv.x < 0.0 || texUv.x > 1.0 || texUv.y < 0.0 || texUv.y > 1.0) {
    return vec4(0.0);
  }
  return texture2D(u_tex, texUv);
}

void main() {
  vec2 delta = (v_uv - u_mouse) * u_aspect;
  float dist = length(delta);

  // Soft fluid lens falloff around cursor trail
  float influence = exp(-dist * dist * 18.0) * u_energy;
  float wave = sin(dist * 34.0 - u_time * 9.0) * 0.007 * influence;

  vec2 dir = dist > 0.0001 ? normalize(delta) : vec2(0.0);
  vec2 distort = u_vel * influence * 0.1 + dir * wave;

  // Prismatic RGB chromatic aberration split along velocity/radial vector
  vec2 shift = (u_vel * 0.028 + dir * 0.01) * influence;

  vec4 cR = sampleContained(v_uv + distort + shift);
  vec4 cG = sampleContained(v_uv + distort);
  vec4 cB = sampleContained(v_uv + distort - shift);

  float alpha = max(cG.a, max(cR.a, cB.a)) * clamp(u_energy * 1.15, 0.0, 1.0);
  gl_FragColor = vec4(cR.r, cG.g, cB.b, alpha);
}
`;

/**
 * Gen Studio cursor-reactive WebGL RGB chromatic aberration + fluid refraction
 * shader overlaid pixel-for-pixel on the hero portrait on fine-pointer desktop.
 */
export function PortraitShader({ src, containerRef }: PortraitShaderProps) {
  const canHover = useCanHover();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canHover) return;
    const canvas = canvasRef.current;
    const host = containerRef.current;
    if (!canvas || !host) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: false,
      antialias: true,
    });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uVel = gl.getUniformLocation(program, "u_vel");
    const uEnergy = gl.getUniformLocation(program, "u_energy");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uAspect = gl.getUniformLocation(program, "u_aspect");
    const uRect = gl.getUniformLocation(program, "u_rect");

    const texture = gl.createTexture();
    let textureReady = false;
    let imgW = 935;
    let imgH = 1024;

    const rectState = { x: 0, y: 0, w: 1, h: 1 };

    const updateContainedRect = (cw: number, ch: number) => {
      const scale = Math.min(cw / imgW, ch / imgH);
      const drawnW = imgW * scale;
      const drawnH = imgH * scale;
      rectState.x = ((cw - drawnW) * 0.5) / cw;
      rectState.y = (ch - drawnH) / ch; // object-bottom alignment
      rectState.w = drawnW / cw;
      rectState.h = drawnH / ch;
    };

    const syncSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      updateContainedRect(Math.max(1, rect.width), Math.max(1, rect.height));
    };

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      imgW = img.naturalWidth || 935;
      imgH = img.naturalHeight || 1024;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      textureReady = true;
      syncSize();
    };
    img.src = src;

    syncSize();

    const state = {
      mx: 0.5,
      my: 0.5,
      vx: 0,
      vy: 0,
      energy: 0,
      lastX: 0,
      lastY: 0,
      hasPrev: false,
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;

      if (state.hasPrev) {
        const dx = nx - state.lastX;
        const dy = ny - state.lastY;
        const speed = Math.hypot(dx, dy);
        state.vx = Math.max(-0.25, Math.min(0.25, state.vx * 0.45 + dx * 3.8));
        state.vy = Math.max(-0.25, Math.min(0.25, state.vy * 0.45 + dy * 3.8));
        state.energy = Math.min(1.0, state.energy + speed * 8.5);
      }

      state.mx = nx;
      state.my = ny;
      state.lastX = nx;
      state.lastY = ny;
      state.hasPrev = true;
    };

    const onPointerLeave = () => {
      state.hasPrev = false;
    };

    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("resize", syncSize, { passive: true });

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      rafId = window.requestAnimationFrame(render);
      state.energy *= 0.935;
      state.vx *= 0.9;
      state.vy *= 0.9;

      if (!textureReady) return;

      if (state.energy < 0.004) {
        state.energy = 0;
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        return;
      }

      const t = (now - start) * 0.001;
      const aspectX = canvas.width / Math.max(1, canvas.height);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      gl.uniform2f(uMouse, state.mx, state.my);
      gl.uniform2f(uVel, state.vx, state.vy);
      gl.uniform1f(uEnergy, state.energy);
      gl.uniform1f(uTime, t);
      gl.uniform2f(uAspect, aspectX, 1.0);
      gl.uniform4f(uRect, rectState.x, rectState.y, rectState.w, rectState.h);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", syncSize);
    };
  }, [canHover, containerRef, src]);

  if (!canHover) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
    />
  );
}
