'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { usePortfolio } from '@/context/PortfolioContext'

export default function HeroGalaxy() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const { phosphorMeta, warpActive } = usePortfolio()

  const colorTargetsRef = useRef({
    inside: new THREE.Color(phosphorMeta.brightHex),
    outside: new THREE.Color(phosphorMeta.deepHex),
  })
  const warpTargetRef = useRef(0)

  useEffect(() => {
    colorTargetsRef.current.inside.set(phosphorMeta.brightHex)
    colorTargetsRef.current.outside.set(phosphorMeta.deepHex)
  }, [phosphorMeta])

  useEffect(() => {
    warpTargetRef.current = warpActive ? 1 : 0
  }, [warpActive])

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

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight
    const isMobile = window.matchMedia('(max-width: 768px)').matches

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100)
    camera.position.set(0, 4.5, isMobile ? 9.0 : 7.5)

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: 'high-performance',
    })
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5)
    renderer.setSize(width, height)
    renderer.setPixelRatio(dpr)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    container.appendChild(renderer.domElement)

    // Half-resolution Bloom Post-Processing on desktop; light direct render on mobile
    let composer: EffectComposer | null = null
    let bloomPass: UnrealBloomPass | null = null
    if (!isMobile) {
      try {
        composer = new EffectComposer(renderer)
        composer.setPixelRatio(1)
        const renderPass = new RenderPass(scene, camera)
        bloomPass = new UnrealBloomPass(
          new THREE.Vector2(Math.max(1, Math.floor(width / 2)), Math.max(1, Math.floor(height / 2))),
          0.7,
          0.5,
          0.18
        )
        const outputPass = new OutputPass()
        composer.addPass(renderPass)
        composer.addPass(bloomPass)
        composer.addPass(outputPass)
      } catch {
        composer = null
      }
    }

    const count = isMobile ? 1800 : 3800
    const branches = 3
    const maxRadius = 9.2

    const positions = new Float32Array(count * 3)
    const randomness = new Float32Array(count * 3)
    const scales = new Float32Array(count)
    const radialMix = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const radius = Math.random() * maxRadius
      const branchAngle = ((i % branches) / branches) * Math.PI * 2
      const spinAngle = radius * 0.92

      positions[i3] = Math.cos(branchAngle + spinAngle) * radius
      positions[i3 + 1] = 0
      positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius

      const randomPower = 4.0
      randomness[i3] = Math.pow(Math.random(), randomPower) * (Math.random() < 0.5 ? 1 : -1) * 0.55 * radius
      randomness[i3 + 1] = Math.pow(Math.random(), randomPower) * (Math.random() < 0.5 ? 1 : -1) * 0.35 * radius
      randomness[i3 + 2] = Math.pow(Math.random(), randomPower) * (Math.random() < 0.5 ? 1 : -1) * 0.55 * radius

      scales[i] = Math.random() + 0.35
      radialMix[i] = radius / maxRadius
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))
    geometry.setAttribute('aRandomness', new THREE.BufferAttribute(randomness, 3))
    geometry.setAttribute('aRadialMix', new THREE.BufferAttribute(radialMix, 1))

    const vertexShader = `
      uniform float uTime;
      uniform float uSize;
      uniform float uWarp;
      uniform float uScroll;
      uniform vec2 uPointer;
      uniform vec3 uColorInside;
      uniform vec3 uColorOutside;

      attribute float aScale;
      attribute vec3 aRandomness;
      attribute float aRadialMix;

      varying vec3 vColor;
      varying float vAlphaBoost;

      void main() {
        vec4 modelPosition = modelMatrix * vec4(position, 1.0);

        float angle = atan(modelPosition.x, modelPosition.z);
        float distanceToCenter = max(length(modelPosition.xz), 0.001);
        float speedFactor = 0.18 + uWarp * 1.45;
        float angleOffset = (1.0 / distanceToCenter) * uTime * speedFactor;
        angle += angleOffset;

        modelPosition.x = cos(angle) * distanceToCenter;
        modelPosition.z = sin(angle) * distanceToCenter;
        modelPosition.xyz += aRandomness;

        vec2 pointerXZ = vec2(uPointer.x * 6.5, uPointer.y * 5.0);
        float distToPointer = length(modelPosition.xz - pointerXZ);
        float influence = smoothstep(2.8, 0.0, distToPointer);
        vec2 pushDir = normalize(modelPosition.xz - pointerXZ + vec2(0.0001));
        modelPosition.xz += pushDir * influence * 0.55;
        modelPosition.y += influence * 0.65;

        modelPosition.z += uScroll * 2.2 * (1.0 - aRadialMix);
        modelPosition.y += sin(uTime * 1.6 + distanceToCenter) * uWarp * 0.35;

        vec4 viewPosition = viewMatrix * modelPosition;
        vec4 projectedPosition = projectionMatrix * viewPosition;
        gl_Position = projectedPosition;

        float pulse = 1.0 + sin(uTime * 2.5 + aScale * 10.0) * 0.25 + uWarp * 0.6;
        gl_PointSize = uSize * aScale * pulse;
        gl_PointSize *= (1.0 / max(-viewPosition.z, 0.5));

        vColor = mix(uColorInside, uColorOutside, aRadialMix);
        vAlphaBoost = influence * 0.35 + uWarp * 0.3;
      }
    `

    const fragmentShader = `
      varying vec3 vColor;
      varying float vAlphaBoost;

      void main() {
        float strength = distance(gl_PointCoord, vec2(0.5));
        strength = 1.0 - strength;
        strength = pow(strength, 4.5);

        if (strength < 0.06) discard;
        gl_FragColor = vec4(vColor * (1.1 + vAlphaBoost), min(1.0, strength * (0.85 + vAlphaBoost)));
      }
    `

    const material = new THREE.ShaderMaterial({
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uSize: { value: 46.0 * dpr },
        uWarp: { value: 0 },
        uScroll: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uColorInside: { value: colorTargetsRef.current.inside.clone() },
        uColorOutside: { value: colorTargetsRef.current.outside.clone() },
      },
    })

    const points = new THREE.Points(geometry, material)
    scene.add(points)

    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0
    let scrollFactor = 0
    let targetScroll = 0
    let warpCurrent = 0
    let deviceBeta = 0
    let deviceGamma = 0
    let targetBeta = 0
    let targetGamma = 0

    let isVisible = true
    let frameId: number | null = null
    const clock = new THREE.Clock()

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX - window.innerWidth / 2) / (window.innerWidth / 2)
      mouseY = (event.clientY - window.innerHeight / 2) / (window.innerHeight / 2)
    }

    const handleScroll = () => {
      const heroH = Math.max(window.innerHeight, 600)
      targetScroll = Math.min(1.5, window.scrollY / heroH)
    }

    const handleDeviceOrientation = (event: DeviceOrientationEvent) => {
      if (event.beta !== null && event.gamma !== null) {
        targetBeta = Math.max(-30, Math.min(30, event.beta)) / 30
        targetGamma = Math.max(-30, Math.min(30, event.gamma)) / 30
      }
    }

    const animate = () => {
      if (!isVisible) {
        frameId = null
        return
      }
      frameId = requestAnimationFrame(animate)

      const elapsedTime = clock.getElapsedTime()
      material.uniforms.uTime.value = elapsedTime

      targetX += (mouseX - targetX) * 0.06
      targetY += (mouseY - targetY) * 0.06
      scrollFactor += (targetScroll - scrollFactor) * 0.08
      warpCurrent += (warpTargetRef.current - warpCurrent) * 0.08
      deviceBeta += (targetBeta - deviceBeta) * 0.06
      deviceGamma += (targetGamma - deviceGamma) * 0.06

      material.uniforms.uColorInside.value.lerp(colorTargetsRef.current.inside, 0.08)
      material.uniforms.uColorOutside.value.lerp(colorTargetsRef.current.outside, 0.08)
      material.uniforms.uWarp.value = warpCurrent
      material.uniforms.uScroll.value = scrollFactor
      material.uniforms.uPointer.value.set(targetX, targetY)

      if (bloomPass) {
        bloomPass.strength = 0.68 + warpCurrent * 0.72
      }

      const tiltX = targetX * 0.4 + deviceGamma * 0.2
      const tiltY = targetY * 0.4 + deviceBeta * 0.2

      points.rotation.y = elapsedTime * 0.025 + tiltX * 0.3 + scrollFactor * 0.35
      points.rotation.x = tiltY * 0.2 + scrollFactor * 0.2

      camera.position.x = tiltX * 1.5
      camera.position.y = 4.5 - tiltY * 1.2 - scrollFactor * 1.6
      camera.position.z = (isMobile ? 9.0 : 7.5) - scrollFactor * 2.8 - warpCurrent * 2.2
      camera.lookAt(0, 0, 0)

      if (composer) {
        composer.render()
      } else {
        renderer.render(scene, camera)
      }
    }

    // Pause WebGL completely when Hero section scrolls out of viewport
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        const nextVisible = entry.isIntersecting
        if (nextVisible && !isVisible) {
          isVisible = true
          clock.getDelta()
          if (frameId === null) animate()
        } else {
          isVisible = nextVisible
        }
      },
      { threshold: 0.02 }
    )
    visibilityObserver.observe(container)

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('deviceorientation', handleDeviceOrientation)

    animate()

    const handleResize = () => {
      if (!container) return
      const w = container.clientWidth || window.innerWidth
      const h = container.clientHeight || window.innerHeight
      const nextDpr = Math.min(window.devicePixelRatio || 1, 1.5)

      camera.aspect = w / h
      camera.updateProjectionMatrix()

      renderer.setSize(w, h)
      renderer.setPixelRatio(nextDpr)
      material.uniforms.uSize.value = 46.0 * nextDpr
      if (composer) {
        composer.setSize(w, h)
      }
    }

    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    return () => {
      isVisible = false
      visibilityObserver.disconnect()
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('deviceorientation', handleDeviceOrientation)
      if (frameId !== null) cancelAnimationFrame(frameId)
      resizeObserver.disconnect()

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }

      geometry.dispose()
      material.dispose()
      composer?.dispose()
      renderer.dispose()
    }
  }, [prefersReducedMotion])

  if (prefersReducedMotion) {
    return (
      <div className="absolute inset-0 flex items-center justify-center opacity-15 pointer-events-none">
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
