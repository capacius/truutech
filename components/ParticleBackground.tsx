'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let animId: number

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x050c14, 0.0018)

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 50
    camera.position.y = 10

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    const count = 2000
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 150
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    // Desaturated cyan matching --cyan: oklch(0.78 0.19 195) ≈ #00c0d4
    const material = new THREE.PointsMaterial({
      size: 0.18,
      color: 0x00b8cc,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })

    const mesh = new THREE.Points(geometry, material)
    scene.add(mesh)

    let mx = 0
    let my = 0

    const onMove = (e: MouseEvent) => {
      mx = e.clientX - window.innerWidth / 2
      my = e.clientY - window.innerHeight / 2
    }
    window.addEventListener('mousemove', onMove)

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    const clock = new THREE.Clock()

    const tick = () => {
      animId = requestAnimationFrame(tick)
      const t = clock.getElapsedTime()

      const arr = geometry.attributes.position.array as Float32Array
      for (let i = 0; i < count; i++) {
        const x = arr[i * 3]
        arr[i * 3 + 1] = Math.sin(t * 0.5 + x * 0.1) * 5 + Math.cos(t * 0.3 + x * 0.1) * 5
      }
      geometry.attributes.position.needsUpdate = true

      mesh.rotation.y += 0.05 * (mx * 0.001 - mesh.rotation.y)
      mesh.rotation.x += 0.05 * (my * 0.001 - mesh.rotation.x)
      mesh.rotation.z = t * 0.05

      renderer.render(scene, camera)
    }

    tick()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      geometry.dispose()
      material.dispose()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        opacity: 0.55,
        pointerEvents: 'none',
      }}
    />
  )
}
