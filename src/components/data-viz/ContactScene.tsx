import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial, Float } from '@react-three/drei'
import * as THREE from 'three'

function DataSphere() {
  const ref = useRef<THREE.Points>(null!)
  
  // Générer des points aléatoires dans une sphère
  const points = new Float32Array(3000)
  for (let i = 0; i < 3000; i += 3) {
    const u = Math.random()
    const v = Math.random()
    const theta = 2 * Math.PI * u
    const phi = Math.acos(2 * v - 1)
    const r = 1.5
    points[i] = r * Math.sin(phi) * Math.cos(theta)
    points[i + 1] = r * Math.sin(phi) * Math.sin(theta)
    points[i + 2] = r * Math.cos(phi)
  }

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    ref.current.rotation.y = t * 0.1
    ref.current.rotation.x = t * 0.05
  })

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={points} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#F97316"
          size={0.015}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  )
}

const ContactScene: React.FC = () => {
  return (
    <div className="w-full h-[400px] cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
          <DataSphere />
        </Float>
      </Canvas>
    </div>
  )
}

export default ContactScene
