import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

interface ThreeCanvasProps {
  geometryType?: 'torusKnot' | 'sphere' | 'icosahedron' | 'dodecahedron'
  speed?: number
  particlesCount?: number
  wireframe?: boolean
}

export default function ThreeCanvas({
  geometryType = 'torusKnot',
  speed = 1,
  particlesCount = 400,
  wireframe = true,
}: ThreeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  // Refs to allow animation loop to access changing props
  const speedRef = useRef(speed)
  useEffect(() => { speedRef.current = speed }, [speed])

  // Refs to keep track of Three.js objects for reactive updates
  const meshRef = useRef<THREE.Mesh | null>(null)
  const materialRef = useRef<THREE.MeshPhysicalMaterial | null>(null)
  const particlesRef = useRef<THREE.Points | null>(null)
  const particlesGeoRef = useRef<THREE.BufferGeometry | null>(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)

    const handleMediaChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches)
    }
    mediaQuery.addEventListener('change', handleMediaChange)
    return () => mediaQuery.removeEventListener('change', handleMediaChange)
  }, [])

  // Reactive geometry type update
  useEffect(() => {
    const mesh = meshRef.current
    if (!mesh) return

    mesh.geometry.dispose()
    if (geometryType === 'torusKnot') {
      mesh.geometry = new THREE.TorusKnotGeometry(1.1, 0.32, 160, 16)
    } else if (geometryType === 'sphere') {
      mesh.geometry = new THREE.SphereGeometry(1.2, 32, 32)
    } else if (geometryType === 'icosahedron') {
      mesh.geometry = new THREE.IcosahedronGeometry(1.3, 1)
    } else if (geometryType === 'dodecahedron') {
      mesh.geometry = new THREE.DodecahedronGeometry(1.3, 0)
    }
  }, [geometryType])

  // Reactive wireframe state update
  useEffect(() => {
    const material = materialRef.current
    if (!material) return
    material.wireframe = wireframe
  }, [wireframe])

  // Reactive particles count update
  useEffect(() => {
    const particleSystem = particlesRef.current
    const particlesGeometry = particlesGeoRef.current
    if (!particleSystem || !particlesGeometry) return

    const positions = new Float32Array(particlesCount * 3)
    const colors = new Float32Array(particlesCount * 3)

    const colorGreen1 = new THREE.Color('#22c55e')
    const colorGreen2 = new THREE.Color('#10b981')

    for (let i = 0; i < particlesCount * 3; i += 3) {
      const r = 2.2 + Math.random() * 3.8
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 2 - 1)

      positions[i] = r * Math.sin(phi) * Math.cos(theta)
      positions[i + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i + 2] = r * Math.cos(phi)

      const mixedColor = colorGreen1.clone().lerp(colorGreen2, Math.random())
      colors[i] = mixedColor.r
      colors[i + 1] = mixedColor.g
      colors[i + 2] = mixedColor.b
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    
    particlesGeometry.getAttribute('position').needsUpdate = true
    particlesGeometry.getAttribute('color').needsUpdate = true
  }, [particlesCount])

  useEffect(() => {
    if (prefersReducedMotion) return

    const container = containerRef.current
    if (!container) return

    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    )
    camera.position.z = 6.5

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4)
    scene.add(ambientLight)

    const directionalLight1 = new THREE.DirectionalLight(0x22c55e, 2.5) // Green
    directionalLight1.position.set(5, 5, 5)
    scene.add(directionalLight1)

    const directionalLight2 = new THREE.DirectionalLight(0x10b981, 2.5) // Emerald Green
    directionalLight2.position.set(-5, -5, 5)
    scene.add(directionalLight2)

    const pointLight = new THREE.PointLight(0x4ade80, 4, 12) // Neon Green
    pointLight.position.set(0, 0, 2)
    scene.add(pointLight)

    let currentGeo: THREE.BufferGeometry
    if (geometryType === 'torusKnot') {
      currentGeo = new THREE.TorusKnotGeometry(1.1, 0.32, 160, 16)
    } else if (geometryType === 'sphere') {
      currentGeo = new THREE.SphereGeometry(1.2, 32, 32)
    } else if (geometryType === 'icosahedron') {
      currentGeo = new THREE.IcosahedronGeometry(1.3, 1)
    } else {
      currentGeo = new THREE.DodecahedronGeometry(1.3, 0)
    }
    
    const material = new THREE.MeshPhysicalMaterial({
      color: 0x22c55e,
      emissive: 0x010502,
      roughness: 0.2,
      metalness: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      wireframe: wireframe,
      flatShading: true,
    })

    const torusKnot = new THREE.Mesh(currentGeo, material)
    scene.add(torusKnot)
    meshRef.current = torusKnot
    materialRef.current = material

    const particlesGeometry = new THREE.BufferGeometry()
    const positions = new Float32Array(particlesCount * 3)
    const colors = new Float32Array(particlesCount * 3)

    const colorGreen1 = new THREE.Color('#22c55e')
    const colorGreen2 = new THREE.Color('#10b981')

    for (let i = 0; i < particlesCount * 3; i += 3) {
      const r = 2.2 + Math.random() * 3.8
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 2 - 1)

      positions[i] = r * Math.sin(phi) * Math.cos(theta)
      positions[i + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i + 2] = r * Math.cos(phi)

      const mixedColor = colorGreen1.clone().lerp(colorGreen2, Math.random())
      colors[i] = mixedColor.r
      colors[i + 1] = mixedColor.g
      colors[i + 2] = mixedColor.b
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    particlesGeoRef.current = particlesGeometry

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })

    const particleSystem = new THREE.Points(particlesGeometry, particlesMaterial)
    scene.add(particleSystem)
    particlesRef.current = particleSystem

    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0

    let scrollY = 0
    let targetScrollY = 0

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX - window.innerWidth / 2) / (window.innerWidth / 2)
      mouseY = (event.clientY - window.innerHeight / 2) / (window.innerHeight / 2)
    }

    const handleScroll = () => {
      targetScrollY = window.scrollY
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', handleScroll)

    let animationFrameId: number
    const clock = new THREE.Clock()

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate)

      const elapsedTime = clock.getElapsedTime()
      const currentSpeedMultiplier = speedRef.current

      targetX += (mouseX - targetX) * 0.05
      targetY += (mouseY - targetY) * 0.05
      scrollY += (targetScrollY - scrollY) * 0.08

      torusKnot.rotation.x = elapsedTime * 0.12 * currentSpeedMultiplier + targetY * 0.6
      torusKnot.rotation.y = elapsedTime * 0.18 * currentSpeedMultiplier + targetX * 0.6

      const pulse = 1.0 + Math.sin(elapsedTime * 1.8) * 0.04
      const scrollScale = Math.min(scrollY * 0.0006, 0.4)
      torusKnot.scale.set(pulse + scrollScale, pulse + scrollScale, pulse + scrollScale)

      particleSystem.rotation.y = -elapsedTime * 0.03 * currentSpeedMultiplier + targetX * 0.25
      particleSystem.rotation.x = elapsedTime * 0.015 * currentSpeedMultiplier + targetY * 0.25

      camera.position.x = targetX * 0.4
      camera.position.y = -targetY * 0.4
      camera.lookAt(scene.position)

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
    }

    const resizeObserver = new ResizeObserver(() => {
      handleResize()
    })
    resizeObserver.observe(container)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(animationFrameId)
      resizeObserver.disconnect()

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }

      currentGeo.dispose()
      material.dispose()
      particlesGeometry.dispose()
      particlesMaterial.dispose()
      renderer.dispose()
    }
  }, [prefersReducedMotion])

  if (prefersReducedMotion) {
    return (
      <div className="w-full h-full flex items-center justify-center opacity-20">
        <div 
          className="w-40 h-40 border border-dashed rounded-full"
          style={{
            borderColor: 'var(--accent)',
            animation: 'spin 30s linear infinite',
          }}
        />
        <style>{`
          @keyframes spin {
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    )
  }

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full min-h-[320px] md:min-h-[480px]"
      style={{ position: 'relative', overflow: 'hidden' }}
    />
  )
}
