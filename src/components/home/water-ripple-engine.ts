/* Framework-free WebGL1 water-ripple engine for the homepage hero.
   Height-field simulation ping-ponged between two half-float framebuffer
   textures; the render pass refracts the hero photo through the field.
   Throws from the constructor (or rejects init) when WebGL/extensions are
   unavailable — the caller falls back to the static image. */

interface RippleEngineOptions {
  canvas: HTMLCanvasElement;
  imageUrl: string;
  onReady: () => void;
  maxDpr?: number;
  simMax?: number;
  damping?: number;
}

interface Drop {
  x: number; // CSS px within canvas
  y: number;
  radius: number; // in sim pixels
  strength: number;
}

const VERTEX_SRC = `
attribute vec2 aPos;
varying vec2 vUv;
void main() { vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const PRECISION = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
`;

const UPDATE_SRC = `${PRECISION}
uniform sampler2D uSim;
uniform vec2 uTexel;
uniform float uDamping;
varying vec2 vUv;
void main() {
  vec4 info = texture2D(uSim, vUv);
  float avg = 0.25 * (
    texture2D(uSim, vUv - vec2(uTexel.x, 0.0)).r +
    texture2D(uSim, vUv + vec2(uTexel.x, 0.0)).r +
    texture2D(uSim, vUv - vec2(0.0, uTexel.y)).r +
    texture2D(uSim, vUv + vec2(0.0, uTexel.y)).r);
  info.g += (avg - info.r) * 2.0;
  info.g *= uDamping;
  info.r += info.g;
  info.r *= 0.999;
  gl_FragColor = info;
}
`;

const DROP_SRC = `${PRECISION}
uniform sampler2D uSim;
uniform vec2 uCenter;
uniform vec2 uSimSize;
uniform float uRadius;
uniform float uStrength;
varying vec2 vUv;
void main() {
  vec4 info = texture2D(uSim, vUv);
  float d = length((vUv - uCenter) * uSimSize);
  float drop = max(0.0, 1.0 - d / uRadius);
  drop = 0.5 - cos(drop * 3.14159265) * 0.5;
  info.r += drop * uStrength;
  gl_FragColor = info;
}
`;

const RENDER_SRC = `${PRECISION}
uniform sampler2D uSim;
uniform sampler2D uImage;
uniform vec2 uTexel;
uniform vec2 uCoverScale;
uniform vec2 uCoverOffset;
varying vec2 vUv;
void main() {
  float h  = texture2D(uSim, vUv).r;
  float hx = texture2D(uSim, vUv + vec2(uTexel.x, 0.0)).r;
  float hy = texture2D(uSim, vUv + vec2(0.0, uTexel.y)).r;
  vec2 grad = vec2(hx - h, hy - h) * 30.0;
  vec2 bgUv = vUv * uCoverScale + uCoverOffset;
  vec3 color = texture2D(uImage, bgUv + grad * 0.05).rgb;
  float spec = pow(max(0.0, dot(grad, normalize(vec2(-0.5, 1.0)))) * 0.35, 4.0);
  gl_FragColor = vec4(color + spec, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('shader alloc failed');
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(`shader compile failed: ${log}`);
  }
  return shader;
}

function link(gl: WebGLRenderingContext, fsSrc: string): WebGLProgram {
  const program = gl.createProgram();
  if (!program) throw new Error('program alloc failed');
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX_SRC));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fsSrc));
  gl.bindAttribLocation(program, 0, 'aPos');
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(program);
    gl.deleteProgram(program);
    throw new Error(`program link failed: ${log}`);
  }
  return program;
}

export class RippleEngine {
  private canvas: HTMLCanvasElement;
  private gl: WebGLRenderingContext;
  private maxDpr: number;
  private damping: number;
  private imageUrl: string;
  private onReady: () => void;

  private updateProgram: WebGLProgram;
  private dropProgram: WebGLProgram;
  private renderProgram: WebGLProgram;
  private quad: WebGLBuffer;

  private simW: number;
  private simH: number;
  private simTextures: [WebGLTexture, WebGLTexture];
  private simFbos: [WebGLFramebuffer, WebGLFramebuffer];
  private simIndex = 0;

  private imageTexture: WebGLTexture | null = null;
  private imageAspect = 1;
  private coverScale: [number, number] = [1, 1];
  private coverOffset: [number, number] = [0, 0];

  private drops: Drop[] = [];
  private rafId: number | null = null;
  private running = false;
  private ready = false;
  private destroyed = false;
  private lastActivityAt = 0;
  private onContextLost: (e: Event) => void;

  constructor(opts: RippleEngineOptions) {
    this.canvas = opts.canvas;
    this.imageUrl = opts.imageUrl;
    this.onReady = opts.onReady;
    this.maxDpr = opts.maxDpr ?? 1.5;
    this.damping = opts.damping ?? 0.995;
    const simMax = opts.simMax ?? 512;

    const gl = this.canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
      powerPreference: 'low-power',
    }) as WebGLRenderingContext | null;
    if (!gl) throw new Error('WebGL unavailable');
    this.gl = gl;

    // Probe a renderable float texture format for the height field.
    const floatType = this.probeFloatRenderTarget();
    if (floatType === null) throw new Error('no renderable float texture');

    this.updateProgram = link(gl, UPDATE_SRC);
    this.dropProgram = link(gl, DROP_SRC);
    this.renderProgram = link(gl, RENDER_SRC);

    const quad = gl.createBuffer();
    if (!quad) throw new Error('buffer alloc failed');
    this.quad = quad;
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    // Sim resolution: square texels in screen space so ripples stay circular.
    const rect = this.canvas.getBoundingClientRect();
    const aspect = rect.width > 0 && rect.height > 0 ? rect.width / rect.height : 16 / 9;
    this.simW = simMax;
    this.simH = Math.min(simMax, Math.max(64, Math.round(simMax / aspect)));
    this.simTextures = [this.createSimTexture(floatType), this.createSimTexture(floatType)];
    this.simFbos = [this.createFbo(this.simTextures[0]), this.createFbo(this.simTextures[1])];

    this.onContextLost = () => this.stop();
    this.canvas.addEventListener('webglcontextlost', this.onContextLost);

    this.resize();
    void this.loadImage();
  }

  /** Returns the usable texture type for renderable float FBOs, or null. */
  private probeFloatRenderTarget(): number | null {
    const gl = this.gl;
    const candidates: Array<{ ext: string; linearExt: string; type: () => number | undefined }> = [
      {
        ext: 'OES_texture_half_float',
        linearExt: 'OES_texture_half_float_linear',
        type: () => (gl.getExtension('OES_texture_half_float') as { HALF_FLOAT_OES?: number } | null)?.HALF_FLOAT_OES,
      },
      {
        ext: 'OES_texture_float',
        linearExt: 'OES_texture_float_linear',
        type: () => (gl.getExtension('OES_texture_float') ? gl.FLOAT : undefined),
      },
    ];

    for (const candidate of candidates) {
      const type = candidate.type();
      if (type === undefined) continue;
      // Renderability must be verified — the extension alone is not enough.
      const filter = gl.getExtension(candidate.linearExt) ? gl.LINEAR : gl.NEAREST;
      const tex = gl.createTexture();
      const fbo = gl.createFramebuffer();
      if (!tex || !fbo) continue;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 4, 4, 0, gl.RGBA, type, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      const complete = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.deleteFramebuffer(fbo);
      gl.deleteTexture(tex);
      if (complete) {
        this.simFilter = filter;
        return type;
      }
    }
    return null;
  }

  private simFilter: number = 0;

  private createSimTexture(type: number): WebGLTexture {
    const gl = this.gl;
    const tex = gl.createTexture();
    if (!tex) throw new Error('texture alloc failed');
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, this.simW, this.simH, 0, gl.RGBA, type, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, this.simFilter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, this.simFilter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return tex;
  }

  private createFbo(tex: WebGLTexture): WebGLFramebuffer {
    const gl = this.gl;
    const fbo = gl.createFramebuffer();
    if (!fbo) throw new Error('fbo alloc failed');
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      throw new Error('fbo incomplete');
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return fbo;
  }

  private async loadImage(): Promise<void> {
    const img = new Image();
    img.decoding = 'async';
    img.src = this.imageUrl;
    try {
      await img.decode();
    } catch {
      return; // canvas simply never fades in
    }
    if (this.destroyed) return;

    const gl = this.gl;
    this.imageAspect = img.naturalWidth / img.naturalHeight;
    const tex = gl.createTexture();
    if (!tex) return;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    // NPOT texture: clamp + linear, no mips.
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    this.imageTexture = tex;
    this.updateCoverUniforms();

    this.ready = true;
    this.lastActivityAt = performance.now();
    this.start();
    this.onReady();
  }

  /** CSS object-fit: cover equivalent — center-crop the image UV space. */
  private updateCoverUniforms(): void {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const ca = rect.width / rect.height;
    const ia = this.imageAspect;
    if (ca > ia) {
      const visible = ia / ca;
      this.coverScale = [1, visible];
      this.coverOffset = [0, (1 - visible) / 2];
    } else {
      const visible = ca / ia;
      this.coverScale = [visible, 1];
      this.coverOffset = [(1 - visible) / 2, 0];
    }
  }

  drop(xCss: number, yCss: number, radius = 10, strength = 0.014): void {
    if (this.destroyed) return;
    this.drops.push({ x: xCss, y: yCss, radius, strength });
    if (this.drops.length > 8) this.drops.splice(0, this.drops.length - 8);
    this.lastActivityAt = performance.now();
    if (this.ready) this.start();
  }

  start(): void {
    if (this.destroyed || this.running || !this.ready) return;
    this.running = true;
    this.rafId = requestAnimationFrame(this.frame);
  }

  stop(): void {
    this.running = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  resize(): void {
    if (this.destroyed) return;
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, this.maxDpr);
    const w = Math.round(rect.width * dpr);
    const h = Math.round(rect.height * dpr);
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.updateCoverUniforms();
    // Redraw once so a paused/idle canvas doesn't show a stale frame.
    if (this.ready && !this.running) this.renderPass();
  }

  destroy(): void {
    if (this.destroyed) return;
    this.destroyed = true;
    this.stop();
    this.canvas.removeEventListener('webglcontextlost', this.onContextLost);
    const gl = this.gl;
    if (!gl.isContextLost()) {
      gl.deleteBuffer(this.quad);
      gl.deleteProgram(this.updateProgram);
      gl.deleteProgram(this.dropProgram);
      gl.deleteProgram(this.renderProgram);
      this.simTextures.forEach((t) => gl.deleteTexture(t));
      this.simFbos.forEach((f) => gl.deleteFramebuffer(f));
      if (this.imageTexture) gl.deleteTexture(this.imageTexture);
      (gl.getExtension('WEBGL_lose_context') as { loseContext(): void } | null)?.loseContext();
    }
  }

  private frame = (): void => {
    this.rafId = null;
    if (this.destroyed || !this.running || this.gl.isContextLost()) return;

    this.drainDrops();
    this.updatePass();
    this.renderPass();

    // Idle sleep: ripples are fully settled ~4s after the last drop.
    if (performance.now() - this.lastActivityAt > 4000) {
      this.running = false;
      return;
    }
    this.rafId = requestAnimationFrame(this.frame);
  };

  private bindQuad(program: WebGLProgram): void {
    const gl = this.gl;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  }

  private drainDrops(): void {
    const gl = this.gl;
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      this.drops = [];
      return;
    }
    this.bindQuad(this.dropProgram);
    gl.viewport(0, 0, this.simW, this.simH);
    for (const drop of this.drops) {
      const src = this.simIndex;
      const dst = 1 - this.simIndex;
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.simFbos[dst]);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this.simTextures[src]);
      gl.uniform1i(gl.getUniformLocation(this.dropProgram, 'uSim'), 0);
      gl.uniform2f(
        gl.getUniformLocation(this.dropProgram, 'uCenter'),
        drop.x / rect.width,
        1 - drop.y / rect.height,
      );
      gl.uniform2f(gl.getUniformLocation(this.dropProgram, 'uSimSize'), this.simW, this.simH);
      gl.uniform1f(gl.getUniformLocation(this.dropProgram, 'uRadius'), drop.radius);
      gl.uniform1f(gl.getUniformLocation(this.dropProgram, 'uStrength'), drop.strength);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      this.simIndex = dst;
    }
    this.drops = [];
  }

  private updatePass(): void {
    const gl = this.gl;
    const src = this.simIndex;
    const dst = 1 - this.simIndex;
    this.bindQuad(this.updateProgram);
    gl.viewport(0, 0, this.simW, this.simH);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.simFbos[dst]);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.simTextures[src]);
    gl.uniform1i(gl.getUniformLocation(this.updateProgram, 'uSim'), 0);
    gl.uniform2f(gl.getUniformLocation(this.updateProgram, 'uTexel'), 1 / this.simW, 1 / this.simH);
    gl.uniform1f(gl.getUniformLocation(this.updateProgram, 'uDamping'), this.damping);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    this.simIndex = dst;
  }

  private renderPass(): void {
    const gl = this.gl;
    if (!this.imageTexture) return;
    this.bindQuad(this.renderProgram);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.simTextures[this.simIndex]);
    gl.uniform1i(gl.getUniformLocation(this.renderProgram, 'uSim'), 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.imageTexture);
    gl.uniform1i(gl.getUniformLocation(this.renderProgram, 'uImage'), 1);
    gl.uniform2f(gl.getUniformLocation(this.renderProgram, 'uTexel'), 1 / this.simW, 1 / this.simH);
    gl.uniform2f(gl.getUniformLocation(this.renderProgram, 'uCoverScale'), this.coverScale[0], this.coverScale[1]);
    gl.uniform2f(gl.getUniformLocation(this.renderProgram, 'uCoverOffset'), this.coverOffset[0], this.coverOffset[1]);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }
}
