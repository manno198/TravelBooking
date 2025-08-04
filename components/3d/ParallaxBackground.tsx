"use client"

import { useRef, useMemo, Suspense } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Points, PointMaterial } from "@react-three/drei"
import { motion, useScroll, useTransform } from "framer-motion"
import { ErrorBoundary } from "@/components/ui/ErrorBoundary"
import { Scene3DFallback } from "./Scene3DFallback"

function Stars(props: any) {
  const ref = useRef<any>()

  // Generate valid sphere positions manually to avoid NaN values
  const sphere = useMemo(() => {
    const positions = new Float32Array(5000 * 3)
    for (let i = 0; i < 5000; i++) {
      // Generate random point in sphere using proper algorithm
      const u = Math.random()
      const v = Math.random()
      const theta = u * 2.0 * Math.PI
      const phi = Math.acos(2.0 * v - 1.0)
      const r = Math.cbrt(Math.random()) * 1.5 // Cube root for uniform distribution

      const sinTheta = Math.sin(theta)
      const cosTheta = Math.cos(theta)
      const sinPhi = Math.sin(phi)
      const cosPhi = Math.cos(phi)

      const x = r * sinPhi * cosTheta
      const y = r * sinPhi * sinTheta
      const z = r * cosPhi

      positions[i * 3] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z
    }
    return positions
  }, [])

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10
      ref.current.rotation.y -= delta / 15
    }
  })

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial transparent color="#98fc03" size={0.005} sizeAttenuation={true} depthWrite={false} />
      </Points>
    </group>
  )
}

function FloatingCubes() {
  const meshRef = useRef<any>()

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.elapsedTime
      meshRef.current.rotation.x = time * 0.2
      meshRef.current.rotation.y = time * 0.3
      meshRef.current.position.y = Math.sin(time) * 0.1
    }
  })

  return (
    <mesh ref={meshRef} position={[2, 0, -2]}>
      <boxGeometry args={[0.5, 0.5, 0.5]} />
      <meshStandardMaterial color="#98fc03" transparent opacity={0.6} wireframe />
    </mesh>
  )
}

export function ParallaxBackground() {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])

  return (
    <motion.div style={{ y }} className="fixed inset-0 -z-10">
      <ErrorBoundary fallback={Scene3DFallback}>
        <Suspense fallback={<Scene3DFallback />}>
          <Canvas camera={{ position: [0, 0, 1] }}>
            <Stars />
            <FloatingCubes />
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} />
          </Canvas>
        </Suspense>
      </ErrorBoundary>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80 pointer-events-none" />

      {/* Animated Grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(152,252,3,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(152,252,3,0.1)_1px,transparent_1px)] bg-[size:50px_50px] animate-pulse" />
      </div>
    </motion.div>
  )
}
