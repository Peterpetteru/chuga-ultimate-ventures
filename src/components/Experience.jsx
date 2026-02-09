import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
// 1. Import useTexture
import { Text, Environment, useTexture, Sparkles } from '@react-three/drei'

export default function Experience() {
  const meshRef = useRef()

  // 2. Load the textures
  // Note: We access the public folder with just a slash "/"
  const props = useTexture({
    map: '/textures/granite_color.jpg',
    // Make sure there is NO line here asking for 'normalMap'
    roughnessMap: '/textures/granite_rough.png', 
  })

  useFrame((state, delta) => {
    meshRef.current.rotation.y += delta * 0.5
    meshRef.current.rotation.x += delta * 0.2
  })

  return (
    <>
      <Environment preset="city" /> 
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />

      {/* 1. Golden Sand Particles */}
      <Sparkles 
        count={500}
        scale={[10, 10, 10]} 
        size={6} 
        speed={0.4} 
        opacity={0.5} 
        color="#d4b483" // Golden/Sand color
      />

      <Text position={[0, 0, -2]} fontSize={3} color="white" anchorX="center" anchorY="middle">
        CHUGA
      </Text>

      <mesh ref={meshRef} position={[0, 1, 0]} castShadow>
        <boxGeometry args={[2, 2, 2]} />
        {/* 3. Spread the texture props into the material */}
        <meshStandardMaterial {...props} /> 
      </mesh>

      <mesh position={[0, -1.5, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#444" />
      </mesh>
    </>
  )
}