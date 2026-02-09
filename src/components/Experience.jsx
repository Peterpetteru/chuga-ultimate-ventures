import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function Experience() {
  // 1. Hook into the 3D object so we can control it
  const meshRef = useRef()

  // 2. The Animation Loop: Runs 60 times per second
  useFrame((state, delta) => {
    // Rotate the object slightly every frame
    meshRef.current.rotation.y += delta * 0.5 // Speed of rotation
    meshRef.current.rotation.x += delta * 0.2
  })

  return (
    <>
      {/* Lights */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />

      {/* The "Granite Block" */}
      <mesh ref={meshRef} position={[0, 0, 0]}>
        {/* A box that is 2x2x2 units big */}
        <boxGeometry args={[2, 2, 2]} />
        {/* A "Standard" material reacts to light (unlike "Basic" material) */}
        <meshStandardMaterial color="#8c8c8c" roughness={0.8} /> 
      </mesh>
    </>
  )
}