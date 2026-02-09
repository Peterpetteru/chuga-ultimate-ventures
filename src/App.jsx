import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import Experience from './components/Experience'

function App() {
  return (
    <div style={{ height: '100vh', width: '100vw' }}>
      <Canvas 
        shadows
        camera={{ position: [0, 0, 5], fov: 45 }} // Set camera back 5 units
      >
        <Experience />
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  )
}

export default App