import React, { useEffect, useRef } from 'react'

// Fullscreen Quad Vertex Shader
const QUAD_VS = `
attribute vec2 aPosition;
varying vec2 vUv;

void main() {
  vUv = (aPosition + 1.0) * 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`

// Ping-Pong Fluid & Ripple Simulation Fragment Shader
// Solves 2D wave propagation (R: current height, G: previous height)
// + viscous kinetic velocity flow (B: vx, A: vy)
const SIM_FS = `
precision highp float;
uniform sampler2D uPrevTarget;
uniform vec2 uTexelSize;
uniform float uViscosity;
uniform float uDecay;
uniform float uAspect;
uniform float uRadius;
uniform float uIsFloat;
uniform int uSplatCount;
uniform vec2 uPoints[8];
uniform vec2 uVelocities[8];
uniform float uStrengths[8];
varying vec2 vUv;

vec4 readState(vec2 uv) {
  vec4 val = texture2D(uPrevTarget, clamp(uv, 0.0, 1.0));
  if (uIsFloat > 0.5) {
    return val;
  } else {
    return (val - vec4(0.5)) * 2.0;
  }
}

void main() {
  vec4 current = readState(vUv);
  vec4 up    = readState(vUv + vec2(0.0, uTexelSize.y));
  vec4 down  = readState(vUv - vec2(0.0, uTexelSize.y));
  vec4 left  = readState(vUv - vec2(uTexelSize.x, 0.0));
  vec4 right = readState(vUv + vec2(uTexelSize.x, 0.0));

  // 1. Physical 2D wave equation finite difference propagation:
  // Concentric ripples expand outwards across the surface
  float neighborHeight = (up.r + down.r + left.r + right.r) * 0.5;
  float nextHeight = neighborHeight - current.g;
  nextHeight *= uDecay; // Wave propagation damping (0.982)

  // 2. Viscous kinetic velocity diffusion (dragged fluid stream)
  vec2 neighborVel = (up.ba + down.ba + left.ba + right.ba) * 0.25;
  vec2 nextVel = mix(current.ba, neighborVel, uViscosity);
  nextVel *= 0.94; // Velocity drag factor

  // 3. Splat impulse from touches and cursor sweeps
  for (int i = 0; i < 8; i++) {
    if (i >= uSplatCount) break;
    vec2 p = uPoints[i];
    vec2 v = uVelocities[i];
    float s = uStrengths[i];
    vec2 delta = vUv - p;
    delta.x *= uAspect;
    float distSq = dot(delta, delta);
    float influence = exp(-distSq / (2.0 * uRadius * uRadius));

    // Add wave height splash impulse
    nextHeight += s * influence;

    // Add directional flow impulse
    nextVel += v * influence;
  }

  // Next frame: current height becomes previous height in G channel
  vec4 result = vec4(nextHeight, current.r, nextVel.x, nextVel.y);

  if (uIsFloat > 0.5) {
    gl_FragColor = result;
  } else {
    gl_FragColor = clamp(result * 0.5 + vec4(0.5), 0.0, 1.0);
  }
}
`

// Display Fragment Shader (Physical Wave Gradient + Viscous Flow + Chromatic Refraction + Caustic Sheen)
const DISPLAY_FS = `
precision highp float;
uniform sampler2D uTexture;
uniform sampler2D uDisplacement;
uniform vec2 uResolution;
uniform vec2 uImageResolution;
uniform vec2 uTexelSize;
uniform float uStrength;
uniform float uTime;
uniform float uIsFloat;
varying vec2 vUv;

vec2 getCoverUv(vec2 uv) {
  float screenAspect = uResolution.x / uResolution.y;
  float imgAspect = uImageResolution.x / uImageResolution.y;
  vec2 resUv = uv;
  if (screenAspect > imgAspect) {
    resUv.y = (uv.y - 0.5) * (imgAspect / screenAspect) + 0.5;
  } else {
    resUv.x = (uv.x - 0.5) * (screenAspect / imgAspect) + 0.5;
  }
  return resUv;
}

vec4 readState(vec2 uv) {
  vec4 val = texture2D(uDisplacement, clamp(uv, 0.0, 1.0));
  if (uIsFloat > 0.5) {
    return val;
  } else {
    return (val - vec4(0.5)) * 2.0;
  }
}

// Gentle ambient organic idle drift: subtle, silky, zero blur
vec2 getAmbientIdleFlow(vec2 p, float t) {
  float wave1 = sin(p.y * 4.5 + t * 0.45) * cos(p.x * 3.5 + t * 0.35);
  float wave2 = cos(p.x * 5.0 - t * 0.4) * sin(p.y * 3.5 - t * 0.3);
  return vec2(wave1, wave2) * 0.0012;
}

void main() {
  vec2 coverUv = getCoverUv(vUv);

  // Surface slope / normal calculation from ripple wave height field
  float hL = readState(vUv - vec2(uTexelSize.x, 0.0)).r;
  float hR = readState(vUv + vec2(uTexelSize.x, 0.0)).r;
  float hD = readState(vUv - vec2(0.0, uTexelSize.y)).r;
  float hU = readState(vUv + vec2(0.0, uTexelSize.y)).r;
  vec4 centerState = readState(vUv);

  // Surface slope gradient: produces clean, balanced circular wave ripples
  vec2 waveGradient = vec2(hR - hL, hU - hD);

  // Directional flow velocity from touch movements
  vec2 flowVelocity = centerState.ba;

  // Refined fluid displacement: sweet-spot ripple rings and silky flow
  vec2 liquidDisp = waveGradient * 1.58 + flowVelocity * 0.72;
  vec2 ambientFlow = getAmbientIdleFlow(coverUv, uTime);
  vec2 totalDisplacement = liquidDisp + ambientFlow;

  float strength = uStrength;

  // Modulate chromatic separation dynamically: zero blur when idle, pristine fluid chromatic refraction during ripples
  float waveActivity = length(waveGradient) * 12.0 + length(flowVelocity) * 2.5;
  float chromaFactor = clamp(waveActivity, 0.0, 1.0);

  vec2 redOffset   = clamp(coverUv + totalDisplacement * (strength * (1.0 + 0.08 * chromaFactor)), 0.0, 1.0);
  vec2 greenOffset = clamp(coverUv + totalDisplacement * (strength * 1.00), 0.0, 1.0);
  vec2 blueOffset  = clamp(coverUv + totalDisplacement * (strength * (1.0 - 0.08 * chromaFactor)), 0.0, 1.0);

  float r = texture2D(uTexture, redOffset).r;
  float g = texture2D(uTexture, greenOffset).g;
  float b = texture2D(uTexture, blueOffset).b;

  vec3 color = vec3(r, g, b);

  // Subtle, blended liquid surface specular glint on wave crests
  float waveSlope = length(waveGradient);
  if (waveSlope > 0.012) {
    float crestGlint = pow(clamp(waveSlope * 1.85, 0.0, 1.0), 3.0);
    vec3 crestColor = mix(vec3(1.0, 0.55, 0.18), vec3(0.0, 0.85, 0.95), clamp(totalDisplacement.x * 2.2 + 0.5, 0.0, 1.0));
    color += crestColor * (crestGlint * 0.25);
  }

  gl_FragColor = vec4(color, 1.0);
}
`

function createShader(gl, type, source) {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error('Shader compilation failed:', gl.getShaderInfoLog(shader))
    gl.deleteShader(shader)
    return null
  }
  return shader
}

function createProgram(gl, vsSource, fsSource) {
  const vs = createShader(gl, gl.VERTEX_SHADER, vsSource)
  const fs = createShader(gl, gl.FRAGMENT_SHADER, fsSource)
  if (!vs || !fs) return null

  const program = gl.createProgram()
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error('Program link failed:', gl.getProgramInfoLog(program))
    gl.deleteProgram(program)
    return null
  }
  return program
}

/**
 * Pre-processes the editorial portrait image with the exact FUEL X chromatic palette:
 * - Pure pitch background / silhouette: #000000
 * - Deep crimson shadows / vignette: #3B0502 to #780C05 / #550803
 * - Saturated fiery amber/orange skin lighting: #E85011 to #FF5A1F
 * - Subtle electric cyan accent: #00D2D3 along the right facial cheek/jawbone contour line
 */
function prepareEditorialTexture(img) {
  const canvas = document.createElement('canvas')
  const width = img.naturalWidth || 1800
  const height = img.naturalHeight || 1200
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')

  // 1. Fill base with pure pitch black #000000
  ctx.fillStyle = '#000000'
  ctx.fillRect(0, 0, width, height)

  // 2. Draw portrait subject
  ctx.drawImage(img, 0, 0, width, height)

  // If the image is a custom photo/hero that already has the exact lighting and cyan accent, preserve its pristine pixels!
  if (img.src && (img.src.includes('hero_editorial') || img.src.includes('editorial_man') || img.src.includes('anime_hero') || img.src.includes('anime_boy'))) {
    return canvas
  }

  try {
    const imgData = ctx.getImageData(0, 0, width, height)
    const data = imgData.data

    for (let i = 0; i < data.length; i += 4) {
      let r = data[i] / 255
      let g = data[i + 1] / 255
      let b = data[i + 2] / 255

      // Relative luminance
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b

      // A. Pure Pitch Background / Silhouette (#000000)
      if (lum < 0.22) {
        const t = Math.pow(lum / 0.22, 2.5)
        // Deep crimson shadow (#3B0502: 59, 5, 2)
        r = 0.23 * t
        g = 0.02 * t
        b = 0.01 * t
      } else if (lum < 0.45) {
        // B. Deep Crimson Vignette (#550803 to #780C05)
        const t = (lum - 0.22) / 0.23
        r = 0.23 + (0.47 - 0.23) * t
        g = 0.02 + (0.05 - 0.02) * t
        b = 0.01 + (0.02 - 0.01) * t
      } else {
        // C. Vivid Fiery Amber / Orange (#E85011 to #FF5A1F)
        const t = Math.min(1.0, Math.pow((lum - 0.45) / 0.55, 1.15))
        r = 0.47 + (1.0 - 0.47) * t
        g = 0.05 + (0.35 - 0.05) * t
        b = 0.02 + (0.12 - 0.02) * t
      }

      data[i] = Math.round(Math.min(255, r * 255))
      data[i + 1] = Math.round(Math.min(255, g * 255))
      data[i + 2] = Math.round(Math.min(255, b * 255))
    }
    ctx.putImageData(imgData, 0, 0)

    // 3. Key Backlight & Rim Lighting (#E85011 / #FF5A1F bleeding into deep crimson #550803)
    const rimGrad = ctx.createRadialGradient(
      width * 0.74, height * 0.30, width * 0.05,
      width * 0.74, height * 0.30, width * 0.72
    )
    rimGrad.addColorStop(0.0, 'rgba(255, 90, 31, 0.55)')   // #FF5A1F
    rimGrad.addColorStop(0.28, 'rgba(232, 80, 17, 0.40)')  // #E85011
    rimGrad.addColorStop(0.55, 'rgba(85, 8, 3, 0.25)')     // #550803
    rimGrad.addColorStop(0.80, 'rgba(59, 5, 2, 0.12)')     // #3B0502
    rimGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)')

    ctx.globalCompositeOperation = 'screen'
    ctx.fillStyle = rimGrad
    ctx.fillRect(0, 0, width, height)

    // 4. Subtle Electric Cyan Accent (#00D2D3) along the right facial cheek/jawbone contour line
    ctx.save()
    ctx.lineWidth = Math.max(2.5, width * 0.0022)
    ctx.strokeStyle = '#00d2d3'
    ctx.shadowColor = '#00d2d3'
    ctx.shadowBlur = Math.max(12, width * 0.012)
    ctx.globalAlpha = 0.85
    ctx.beginPath()
    ctx.ellipse(
      width * 0.69,
      height * 0.38,
      width * 0.12,
      height * 0.22,
      Math.PI / 7,
      -Math.PI / 3,
      Math.PI / 3
    )
    ctx.stroke()
    ctx.restore()
  } catch (err) {
    console.warn('Canvas pixel processing skipped due to CORS, rendering image directly', err)
  }

  return canvas
}

export default function FluidDistortionCanvas({
  imageUrl = '/editorial_man.jpg',
  strength = 0.052,
  className = '',
}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Initialize WebGL2 context or fallback to WebGL1
    let gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' })
    const isWebGL2 = !!gl
    if (!gl) {
      gl = canvas.getContext('webgl', { alpha: false, antialias: false }) || canvas.getContext('experimental-webgl')
    }

    if (!gl) {
      console.warn('WebGL not supported for fluid distortion.')
      return
    }

    // Determine floating point render target support
    let isFloat = false
    let floatType = gl.UNSIGNED_BYTE
    let internalFormat = gl.RGBA

    if (isWebGL2) {
      const extFloat = gl.getExtension('EXT_color_buffer_float')
      if (extFloat) {
        isFloat = true
        floatType = gl.HALF_FLOAT
        internalFormat = gl.RGBA16F
      }
    } else {
      const extHalf = gl.getExtension('OES_texture_half_float')
      const extHalfLinear = gl.getExtension('OES_texture_half_float_linear')
      if (extHalf && extHalfLinear) {
        isFloat = true
        floatType = extHalf.HALF_FLOAT_OES
        internalFormat = gl.RGBA
      }
    }

    // Compile programs
    const simProgram = createProgram(gl, QUAD_VS, SIM_FS)
    const displayProgram = createProgram(gl, QUAD_VS, DISPLAY_FS)
    if (!simProgram || !displayProgram) return

    // Fullscreen quad buffer
    const quadBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([
        -1.0, -1.0,
         1.0, -1.0,
        -1.0,  1.0,
        -1.0,  1.0,
         1.0, -1.0,
         1.0,  1.0,
      ]),
      gl.STATIC_DRAW
    )

    // Setup ping-pong simulation render targets
    const SIM_RES = 256
    function createRenderTarget() {
      const texture = gl.createTexture()
      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)

      if (isFloat) {
        gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, SIM_RES, SIM_RES, 0, gl.RGBA, floatType, null)
      } else {
        const neutralData = new Uint8Array(SIM_RES * SIM_RES * 4)
        neutralData.fill(128)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, SIM_RES, SIM_RES, 0, gl.RGBA, gl.UNSIGNED_BYTE, neutralData)
      }

      const fbo = gl.createFramebuffer()
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0)
      gl.bindFramebuffer(gl.FRAMEBUFFER, null)

      return { texture, fbo }
    }

    let targetA = createRenderTarget()
    let targetB = createRenderTarget()

    // Setup base image texture (underlying editorial portrait)
    let imgNaturalWidth = 1800
    let imgNaturalHeight = 1200
    const imageTexture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, imageTexture)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)

    // Pure black placeholder
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]))

    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = imageUrl
    img.onload = () => {
      imgNaturalWidth = img.naturalWidth || 1800
      imgNaturalHeight = img.naturalHeight || 1200
      const gradedCanvas = prepareEditorialTexture(img)
      gl.bindTexture(gl.TEXTURE_2D, imageTexture)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, gradedCanvas)
    }

    // Pointer velocity tracking & fluid splat queue
    const splatQueue = []
    let prevPointer = { x: 0, y: 0, active: false }

    const addSplat = (x, y, vx, vy, strength = 0.7) => {
      splatQueue.push({ x, y, vx, vy, strength })
      if (splatQueue.length > 8) {
        splatQueue.shift()
      }
    }

    const handlePointer = (clientX, clientY, isDown = false) => {
      const rect = canvas.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return

      const nx = (clientX - rect.left) / rect.width
      const ny = 1.0 - (clientY - rect.top) / rect.height

      if (nx < 0 || nx > 1 || ny < 0 || ny > 1) return

      if (isDown) {
        // Defined tactile splash on tap/press: creates a defined, graceful circular ripple ring
        addSplat(nx, ny, 0.0, 0.0, 0.75)
        prevPointer = { x: nx, y: ny, active: true }
        return
      }

      if (prevPointer.active) {
        // Calculate velocity vector of touch or cursor movement with calibrated scaling
        const dx = nx - prevPointer.x
        const dy = ny - prevPointer.y
        const speed = Math.sqrt(dx * dx + dy * dy)

        if (speed > 0.0002) {
          const vx = dx * 3.4
          const vy = dy * 3.4
          // Silky wave crest + viscous liquid drag (increased just a little)
          const strength = Math.min(0.58, 0.18 + speed * 3.4)
          addSplat(nx, ny, vx, vy, strength)
        }
      } else {
        addSplat(nx, ny, 0.0, 0.0, 0.32)
      }

      prevPointer = { x: nx, y: ny, active: true }
    }

    const onPointerDown = (e) => handlePointer(e.clientX, e.clientY, true)
    const onPointerMove = (e) => handlePointer(e.clientX, e.clientY, false)

    // Comprehensive mobile touch listeners supporting multi-touch
    const onTouchStart = (e) => {
      for (let i = 0; i < e.touches.length; i++) {
        handlePointer(e.touches[i].clientX, e.touches[i].clientY, true)
      }
    }
    const onTouchMove = (e) => {
      for (let i = 0; i < e.touches.length; i++) {
        handlePointer(e.touches[i].clientX, e.touches[i].clientY, false)
      }
    }
    const onPointerLeave = () => {
      prevPointer.active = false
    }

    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    canvas.addEventListener('pointerleave', onPointerLeave)

    // Window resize handler
    let canvasWidth = 0
    let canvasHeight = 0
    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      const newWidth = Math.floor(rect.width * dpr)
      const newHeight = Math.floor(rect.height * dpr)

      if (canvasWidth !== newWidth || canvasHeight !== newHeight) {
        canvasWidth = newWidth
        canvasHeight = newHeight
        canvas.width = canvasWidth
        canvas.height = canvasHeight
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    // Simulation uniform locations
    const simAttribPos = gl.getAttribLocation(simProgram, 'aPosition')
    const uPrevTargetLoc = gl.getUniformLocation(simProgram, 'uPrevTarget')
    const uTexelSizeLoc = gl.getUniformLocation(simProgram, 'uTexelSize')
    const uViscosityLoc = gl.getUniformLocation(simProgram, 'uViscosity')
    const uDecayLoc = gl.getUniformLocation(simProgram, 'uDecay')
    const uAspectLoc = gl.getUniformLocation(simProgram, 'uAspect')
    const uRadiusLoc = gl.getUniformLocation(simProgram, 'uRadius')
    const uIsFloatSimLoc = gl.getUniformLocation(simProgram, 'uIsFloat')
    const uSplatCountLoc = gl.getUniformLocation(simProgram, 'uSplatCount')
    const uPointsLoc = gl.getUniformLocation(simProgram, 'uPoints')
    const uVelocitiesLoc = gl.getUniformLocation(simProgram, 'uVelocities')
    const uStrengthsLoc = gl.getUniformLocation(simProgram, 'uStrengths')

    // Display uniform locations
    const displayAttribPos = gl.getAttribLocation(displayProgram, 'aPosition')
    const uTextureLoc = gl.getUniformLocation(displayProgram, 'uTexture')
    const uDisplacementLoc = gl.getUniformLocation(displayProgram, 'uDisplacement')
    const uResolutionLoc = gl.getUniformLocation(displayProgram, 'uResolution')
    const uImageResolutionLoc = gl.getUniformLocation(displayProgram, 'uImageResolution')
    const uTexelSizeLocDisp = gl.getUniformLocation(displayProgram, 'uTexelSize')
    const uStrengthLoc = gl.getUniformLocation(displayProgram, 'uStrength')
    const uTimeLoc = gl.getUniformLocation(displayProgram, 'uTime')
    const uIsFloatDispLoc = gl.getUniformLocation(displayProgram, 'uIsFloat')

    // Main animation loop
    let animId
    const pointsArray = new Float32Array(16)
    const velocitiesArray = new Float32Array(16)
    const strengthsArray = new Float32Array(8)
    const startTime = performance.now()

    const render = () => {
      const now = performance.now()
      const elapsedSeconds = (now - startTime) * 0.001

      // 1. Fluid Simulation Pass into offscreen ping-pong buffer
      const splatCount = Math.min(splatQueue.length, 8)
      for (let i = 0; i < splatCount; i++) {
        const item = splatQueue[i]
        pointsArray[i * 2] = item.x
        pointsArray[i * 2 + 1] = item.y
        velocitiesArray[i * 2] = item.vx
        velocitiesArray[i * 2 + 1] = item.vy
        strengthsArray[i] = item.strength || 0.7
      }
      splatQueue.length = 0 // Consume queued splats

      gl.bindFramebuffer(gl.FRAMEBUFFER, targetB.fbo)
      gl.viewport(0, 0, SIM_RES, SIM_RES)
      gl.useProgram(simProgram)

      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer)
      gl.enableVertexAttribArray(simAttribPos)
      gl.vertexAttribPointer(simAttribPos, 2, gl.FLOAT, false, 0, 0)

      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, targetA.texture)
      gl.uniform1i(uPrevTargetLoc, 0)

      gl.uniform2f(uTexelSizeLoc, 1.0 / SIM_RES, 1.0 / SIM_RES)
      gl.uniform1f(uViscosityLoc, 0.24) // Viscous fluid diffusion
      gl.uniform1f(uDecayLoc, 0.975)    // Silkier wave damping factor (~900ms-1100ms smooth dissipation)
      gl.uniform1f(uAspectLoc, canvasWidth / (canvasHeight || 1))
      gl.uniform1f(uRadiusLoc, 0.042)   // Slightly wider, more liquid ripple spread
      gl.uniform1f(uIsFloatSimLoc, isFloat ? 1.0 : 0.0)
      gl.uniform1i(uSplatCountLoc, splatCount)

      if (splatCount > 0) {
        gl.uniform2fv(uPointsLoc, pointsArray)
        gl.uniform2fv(uVelocitiesLoc, velocitiesArray)
        gl.uniform1fv(uStrengthsLoc, strengthsArray)
      }

      gl.drawArrays(gl.TRIANGLES, 0, 6)

      // Ping-pong swap
      const temp = targetA
      targetA = targetB
      targetB = temp

      // 2. Display Pass (Warp & Chromatic Aberration with Ambient Idle Flow & Specular Sheen)
      gl.bindFramebuffer(gl.FRAMEBUFFER, null)
      gl.viewport(0, 0, canvasWidth, canvasHeight)
      gl.useProgram(displayProgram)

      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer)
      gl.enableVertexAttribArray(displayAttribPos)
      gl.vertexAttribPointer(displayAttribPos, 2, gl.FLOAT, false, 0, 0)

      // Bind underlying portrait texture to Unit 0
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, imageTexture)
      gl.uniform1i(uTextureLoc, 0)

      // Bind fluid displacement map from simulation target to Unit 1
      gl.activeTexture(gl.TEXTURE1)
      gl.bindTexture(gl.TEXTURE_2D, targetA.texture)
      gl.uniform1i(uDisplacementLoc, 1)

      gl.uniform2f(uResolutionLoc, canvasWidth || 1, canvasHeight || 1)
      gl.uniform2f(uImageResolutionLoc, imgNaturalWidth, imgNaturalHeight)
      gl.uniform2f(uTexelSizeLocDisp, 1.0 / SIM_RES, 1.0 / SIM_RES)
      gl.uniform1f(uStrengthLoc, strength)
      gl.uniform1f(uTimeLoc, elapsedSeconds)
      gl.uniform1f(uIsFloatDispLoc, isFloat ? 1.0 : 0.0)

      gl.drawArrays(gl.TRIANGLES, 0, 6)

      animId = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      canvas.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('resize', handleResize)

      if (quadBuffer) gl.deleteBuffer(quadBuffer)
      if (imageTexture) gl.deleteTexture(imageTexture)
      if (targetA.texture) gl.deleteTexture(targetA.texture)
      if (targetB.texture) gl.deleteTexture(targetB.texture)
      if (targetA.fbo) gl.deleteFramebuffer(targetA.fbo)
      if (targetB.fbo) gl.deleteFramebuffer(targetB.fbo)
      if (simProgram) gl.deleteProgram(simProgram)
      if (displayProgram) gl.deleteProgram(displayProgram)
    }
  }, [imageUrl, strength])

  return (
    <canvas
      ref={canvasRef}
      className={`fluid-distortion-canvas ${className}`}
      style={{ display: 'block', width: '100%', height: '100%', touchAction: 'pan-y' }}
    />
  )
}
