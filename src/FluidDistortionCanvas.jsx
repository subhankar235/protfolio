import React, { useEffect, useRef } from 'react'

const VS_SOURCE = `
attribute vec2 aPosition;
varying vec2 vUv;

void main() {
  vUv = (aPosition + 1.0) * 0.5;
  vUv.y = 1.0 - vUv.y;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`

const FS_SOURCE = `
precision highp float;
uniform sampler2D uTexture;
uniform sampler2D uDisplacement;
uniform vec2 uResolution;
uniform vec2 uImageResolution;
uniform float uStrength;
varying vec2 vUv;

void main() {
  vec2 s = uResolution;
  vec2 i = uImageResolution;
  float rs = s.x / s.y;
  float ri = i.x / i.y;
  vec2 newUv = vUv;
  if (rs > ri) {
    newUv.y = (vUv.y - 0.5) * (ri / rs) + 0.5;
  } else {
    newUv.x = (vUv.x - 0.5) * (rs / ri) + 0.5;
  }

  // Sample displacement velocity from fluid canvas pass (neutral is vec2(0.5, 0.5))
  vec4 displacement = texture2D(uDisplacement, vUv);
  vec2 dispVector = (displacement.rg - vec2(0.5, 0.5)) * 2.0;

  // Displace texture UVs according to water velocity vector
  vec2 distortedUv = clamp(newUv + dispVector * uStrength, 0.0, 1.0);

  // Sample the background portrait
  vec4 color = texture2D(uTexture, distortedUv);

  // Dramatic noir/crimson contrast matching hero design
  color.rgb = (color.rgb - 0.5) * 1.25 + 0.5;
  color.rgb *= 0.65;
  float gray = dot(color.rgb, vec3(0.299, 0.587, 0.114));
  color.rgb = mix(color.rgb, vec3(gray), 0.08);

  // Tactile water surface liquid refraction & caustic ripple wave glow
  // Ensures water ripples are vividly visible across the entire canvas (including shadows and left side)
  float dispIntensity = length(dispVector);
  if (dispIntensity > 0.004) {
    vec3 waterGlow = vec3(1.0, 0.45, 0.18) * (dispIntensity * 0.45);
    vec3 waveHighlight = vec3(0.35, 0.65, 0.95) * (abs(dispVector.x - dispVector.y) * 0.35);
    color.rgb += waterGlow + waveHighlight;
  }

  gl_FragColor = color;
}
`

function createShader(gl, type, source) {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error('Shader compilation error:', gl.getShaderInfoLog(shader))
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
    console.error('Program link error:', gl.getProgramInfoLog(program))
    gl.deleteProgram(program)
    return null
  }
  return program
}

export default function FluidDistortionCanvas({
  imageUrl = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1800&q=85',
  strength = 0.055,
  className = '',
}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl', { alpha: false, antialias: true }) || canvas.getContext('experimental-webgl')
    if (!gl) {
      console.warn('WebGL not supported for fluid distortion, falling back to static CSS.')
      return
    }

    const program = createProgram(gl, VS_SOURCE, FS_SOURCE)
    if (!program) return

    gl.useProgram(program)

    // Full screen quad buffer
    const positionBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer)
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

    const aPosition = gl.getAttribLocation(program, 'aPosition')
    gl.enableVertexAttribArray(aPosition)
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0)

    const uTextureLoc = gl.getUniformLocation(program, 'uTexture')
    const uDisplacementLoc = gl.getUniformLocation(program, 'uDisplacement')
    const uResolutionLoc = gl.getUniformLocation(program, 'uResolution')
    const uImageResolutionLoc = gl.getUniformLocation(program, 'uImageResolution')
    const uStrengthLoc = gl.getUniformLocation(program, 'uStrength')

    gl.uniform1i(uTextureLoc, 0)
    gl.uniform1i(uDisplacementLoc, 1)
    gl.uniform1f(uStrengthLoc, strength)

    // Setup base image texture
    const imageTexture = gl.createTexture()
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, imageTexture)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)

    // Placeholder 1x1 dark pixel while image loads
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([8, 8, 8, 255]))

    let imgNaturalWidth = 1800
    let imgNaturalHeight = 1200

    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = imageUrl
    img.onload = () => {
      imgNaturalWidth = img.naturalWidth || 1800
      imgNaturalHeight = img.naturalHeight || 1200
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, imageTexture)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
    }

    // Setup offscreen 2D displacement canvas for fluid simulation
    const DISP_SIZE = 256
    const dispCanvas = document.createElement('canvas')
    dispCanvas.width = DISP_SIZE
    dispCanvas.height = DISP_SIZE
    const dispCtx = dispCanvas.getContext('2d')
    dispCtx.fillStyle = 'rgb(128, 128, 128)'
    dispCtx.fillRect(0, 0, DISP_SIZE, DISP_SIZE)

    const dispTexture = gl.createTexture()
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, dispTexture)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, dispCanvas)

    // Fluid dynamics state
    const ripples = []
    let lastPointer = { x: 0, y: 0, time: 0, active: false }

    const addRipple = (x, y, vx = 0.5, vy = 0.5, power = 1.0) => {
      const speed = Math.sqrt(vx * vx + vy * vy)
      const clampedSpeed = Math.min(speed, 60)
      ripples.push({
        x: x * DISP_SIZE,
        y: y * DISP_SIZE,
        vx: (vx / (speed || 1)),
        vy: (vy / (speed || 1)),
        radius: 4,
        maxRadius: Math.max(38, Math.min(100, clampedSpeed * 3.6 * power)),
        strength: Math.min(1.0, (0.5 + clampedSpeed * 0.035) * power),
        age: 0,
      })
      if (ripples.length > 50) {
        ripples.shift()
      }
    }

    const handlePointer = (clientX, clientY, isDown = false) => {
      const rect = canvas.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return

      const nx = (clientX - rect.left) / rect.width
      const ny = (clientY - rect.top) / rect.height

      if (nx < 0 || nx > 1 || ny < 0 || ny > 1) return

      const now = performance.now()
      if (isDown) {
        // Immediate splash ripples when tapping/clicking anywhere on the screen
        addRipple(nx, ny, 1.0, 0.8, 1.4)
        addRipple(nx, ny, -0.8, -1.0, 1.1)
        lastPointer = { x: clientX, y: clientY, time: now, active: true }
        return
      }

      if (lastPointer.active) {
        const dx = clientX - lastPointer.x
        const dy = clientY - lastPointer.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        const dt = Math.max(now - lastPointer.time, 1)

        // Threshold so we spawn fluid points smoothly
        if (dist > 4 || dt > 45) {
          const vx = (dx / dt) * 18
          const vy = (dy / dt) * 18
          addRipple(nx, ny, vx, vy)
        }
      } else {
        addRipple(nx, ny, 0.8, 0.8, 1.0)
      }

      lastPointer = { x: clientX, y: clientY, time: now, active: true }
    }

    const onPointerDown = (e) => {
      handlePointer(e.clientX, e.clientY, true)
    }

    const onPointerMove = (e) => {
      handlePointer(e.clientX, e.clientY, false)
    }

    const onTouchStart = (e) => {
      if (e.touches.length > 0) {
        handlePointer(e.touches[0].clientX, e.touches[0].clientY, true)
      }
    }

    const onTouchMove = (e) => {
      if (e.touches.length > 0) {
        handlePointer(e.touches[0].clientX, e.touches[0].clientY, false)
      }
    }

    const onPointerLeave = () => {
      lastPointer.active = false
    }

    // Attach listeners to window and canvas to capture smooth sweeps and taps across the entire hero
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    canvas.addEventListener('pointerleave', onPointerLeave)

    // Handle canvas resizing
    let width = 0
    let height = 0
    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      const newWidth = Math.floor(rect.width * dpr)
      const newHeight = Math.floor(rect.height * dpr)

      if (width !== newWidth || height !== newHeight) {
        width = newWidth
        height = newHeight
        canvas.width = width
        canvas.height = height
        gl.viewport(0, 0, width, height)
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    // Simulation & Render Loop
    let animId
    const render = () => {
      // 1. Fluid viscous damping decay on displacement canvas
      // Dissipates trails smoothly over ~600ms to 900ms via viscous fluid drag (decaying factor)
      dispCtx.fillStyle = 'rgba(128, 128, 128, 0.08)'
      dispCtx.fillRect(0, 0, DISP_SIZE, DISP_SIZE)

      // 2. Propagate and render fluid ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i]
        r.age++
        r.radius += 2.2
        r.strength *= 0.94 // Viscous damping decay

        if (r.strength < 0.015 || r.radius > r.maxRadius) {
          ripples.splice(i, 1)
          continue
        }

        // Draw radial wave ripple with directional fluid velocity vectors in R & G
        const rColor = Math.min(255, Math.max(0, Math.round(128 + r.vx * r.strength * 110)))
        const gColor = Math.min(255, Math.max(0, Math.round(128 + r.vy * r.strength * 110)))

        const grad = dispCtx.createRadialGradient(r.x, r.y, Math.max(0, r.radius - 8), r.x, r.y, r.radius + 6)
        grad.addColorStop(0, 'rgba(128, 128, 128, 0)')
        grad.addColorStop(0.5, `rgba(${rColor}, ${gColor}, 128, ${r.strength * 0.85})`)
        grad.addColorStop(1, 'rgba(128, 128, 128, 0)')

        dispCtx.fillStyle = grad
        dispCtx.beginPath()
        dispCtx.arc(r.x, r.y, r.radius + 8, 0, Math.PI * 2)
        dispCtx.fill()
      }

      // 3. Upload updated displacement canvas to WebGL texture
      gl.activeTexture(gl.TEXTURE1)
      gl.bindTexture(gl.TEXTURE_2D, dispTexture)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, dispCanvas)

      // 4. Update uniforms and render quad
      gl.uniform2f(uResolutionLoc, width || 1, height || 1)
      gl.uniform2f(uImageResolutionLoc, imgNaturalWidth, imgNaturalHeight)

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

      if (positionBuffer) gl.deleteBuffer(positionBuffer)
      if (imageTexture) gl.deleteTexture(imageTexture)
      if (dispTexture) gl.deleteTexture(dispTexture)
      if (program) gl.deleteProgram(program)
    }
  }, [imageUrl, strength])

  return (
    <canvas
      ref={canvasRef}
      className={`fluid-distortion-canvas ${className}`}
      style={{ display: 'block', width: '100%', height: '100%' }}
    />
  )
}
