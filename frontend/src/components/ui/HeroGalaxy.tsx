'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export default function HeroGalaxy() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)

    const handleMediaChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches)
    }
    mediaQuery.addEventListener('change', handleMediaChange)
    return () => mediaQuery.removeEventListener('change', handleMediaChange)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) return

    const container = containerRef.current
    if (!container) return

    // Scene setup
    const scene = new THREE.Scene()

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    )
    camera.position.set(0, 4.5, 7.5)

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Galaxy parameters
    const count = 4500
    const branches = 3
    const maxRadius = 9.0

    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const randomness = new Float32Array(count * 3)
    const scales = new Float32Array(count)

    const colorInside = new THREE.Color('#22c55e') // Bright emerald
    const colorOutside = new THREE.Color('#022c22') // Deep dark forest green

    for (let i = 0; i < count; i++) {
      const i3 = i * 3

      // radius
      const radius = Math.random() * maxRadius

      // branch angle
      const branchAngle = ((i % branches) / branches) * Math.PI * 2
      const spinAngle = radius * 0.9

      positions[i3] = Math.cos(branchAngle + spinAngle) * radius
      positions[i3 + 1] = 0
      positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius

      // Randomness spread
      const randomPower = 4.2
      const randomX = Math.pow(Math.random(), randomPower) * (Math.random() < 0.5 ? 1 : -1) * 0.5 * radius
      const randomY = Math.pow(Math.random(), randomPower) * (Math.random() < 0.5 ? 1 : -1) * 0.3 * radius
      const randomZ = Math.pow(Math.random(), randomPower) * (Math.random() < 0.5 ? 1 : -1) * 0.5 * radius

      randomness[i3] = randomX
      randomness[i3 + 1] = randomY
      randomness[i3 + 2] = randomZ

      // Colors interpolation
      const mixedColor = colorInside.clone()
      mixedColor.lerp(colorOutside, radius / maxRadius)
      
      colors[i3] = mixedColor.r
      colors[i3 + 1] = mixedColor.g
      colors[i3 + 2] = mixedColor.b

      // Scale
      scales[i] = Math.random() + 0.3
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))
    geometry.setAttribute('aRandomness', new THREE.BufferAttribute(randomness, 3))

    // Shaders definition
    const vertexShader = `
      uniform float uTime;
      uniform float uSize;
      attribute float aScale;
      attribute vec3 aRandomness;
      varying vec3 vColor;

      void main() {
        vec4 modelPosition = modelMatrix * vec4(position, 1.0);

        // Spin
        float angle = atan(modelPosition.x, modelPosition.z);
        float distanceToCenter = length(modelPosition.xz);
        float angleOffset = (1.0 / distanceToCenter) * uTime * 0.18;
        angle += angleOffset;

        modelPosition.x = cos(angle) * distanceToCenter;
        modelPosition.z = sin(angle) * distanceToCenter;

        // Apply randomness
        modelPosition.xyz += aRandomness;

        vec4 viewPosition = viewMatrix * modelPosition;
        vec4 projectedPosition = projectionMatrix * viewPosition;
        gl_Position = projectedPosition;

        // Sine wave pulsing particle size
        float pulse = 1.0 + sin(uTime * 2.5 + aScale * 10.0) * 0.25;
        gl_PointSize = uSize * aScale * pulse;
        gl_PointSize *= (1.0 / -viewPosition.z);

        vColor = color;
      }
    `

    const fragmentShader = `
      varying vec3 vColor;

      void main() {
        float strength = distance(gl_PointCoord, vec2(0.5));
        strength = 1.0 - strength;
        strength = pow(strength, 5.0);

        if (strength < 0.08) discard;
        gl_FragColor = vec4(vColor, strength * 0.85);
      }
    `

    const material = new THREE.ShaderMaterial({
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
      vertexShader: vertexShader,
      fragmentShader: fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uSize: { value: 45.0 * (renderer.getPixelRatio() || 1) }
      }
    })

    const points = new THREE.Points(geometry, material)
    scene.add(points)

    // Interactive motion tracking (parallax tilt)
    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0

    let deviceBeta = 0
    let deviceGamma = 0
    let targetBeta = 0
    let targetGamma = 0

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX - window.innerWidth / 2) / (window.innerWidth / 2)
      mouseY = (event.clientY - window.innerHeight / 2) / (window.innerHeight / 2)
    }

    const handleDeviceOrientation = (event: DeviceOrientationEvent) => {
      if (event.beta !== null && event.gamma !== null) {
        // Clamp values to prevent extreme tilt
        targetBeta = Math.max(-30, Math.min(30, event.beta)) / 30
        targetGamma = Math.max(-30, Math.min(30, event.gamma)) / 30
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('deviceorientation', handleDeviceOrientation)

    const clock = new THREE.Clock()
    let frameId: number

    const animate = () => {
      frameId = requestAnimationFrame(animate)

      const elapsedTime = clock.getElapsedTime()
      material.uniforms.uTime.value = elapsedTime

      // Smooth lag interpolation
      targetX += (mouseX - targetX) * 0.06
      targetY += (mouseY - targetY) * 0.06
      deviceBeta += (targetBeta - deviceBeta) * 0.06
      deviceGamma += (targetGamma - deviceGamma) * 0.06

      // Combine Mouse movement + Device Tilt
      const tiltX = targetX * 0.4 + deviceGamma * 0.2
      const tiltY = targetY * 0.4 + deviceBeta * 0.2

      points.rotation.y = elapsedTime * 0.025 + tiltX * 0.3
      points.rotation.x = tiltY * 0.2

      // Subtle dynamic camera hover
      camera.position.x = tiltX * 1.5
      camera.position.y = 4.5 - tiltY * 1.2
      camera.lookAt(new THREE.Vector3(0, 0, 0))

      renderer.render(scene, camera)
    }

    animate()

    const handleResize = () => {
      if (!container || !renderer || !camera) return
      const width = container.clientWidth
      const height = container.clientHeight

      camera.aspect = width / height
      camera.updateProjectionMatrix()

      renderer.setSize(width, height)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      material.uniforms.uSize.value = 45.0 * (renderer.getPixelRatio() || 1)
    }

    const resizeObserver = new ResizeObserver(() => {
      handleResize()
    })
    resizeObserver.observe(container)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('deviceorientation', handleDeviceOrientation)
      cancelAnimationFrame(frameId)
      resizeObserver.disconnect()

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }

      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [prefersReducedMotion])

  if (prefersReducedMotion) {
    return (
      <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
        <div className="w-[500px] h-[500px] border border-emerald-500/20 rounded-full animate-[spin_60s_linear_infinite]" />
        <div className="absolute w-[300px] h-[300px] border border-emerald-500/10 rounded-full animate-[spin_40s_linear_infinite_reverse]" />
      </div>
    )
  }

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 w-full h-full z-0"
      style={{ mixBlendMode: 'screen' }}
    />
  )
}
