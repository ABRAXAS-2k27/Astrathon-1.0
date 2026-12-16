import { useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei/core/OrbitControls.js"
import { Vector3 } from "three"

function SceneFrameRequester({ active }) {
  const invalidate = useThree(state => state.invalidate)

  useEffect(() => {
    if (active) invalidate()
  }, [active, invalidate])

  return null
}

function PlanetProjection({ planetRefs, buttonRefs }) {
  const camera = useThree(state => state.camera)
  const size = useThree(state => state.size)
  const position = useMemo(() => new Vector3(), [])

  useFrame(() => {
    planetRefs.forEach((planetRef, index) => {
      const planet = planetRef.current
      const button = buttonRefs[index].current
      if (!planet || !button) return

      planet.updateWorldMatrix(true, false)
      planet.getWorldPosition(position).project(camera)
      const x = ((position.x + 1) / 2) * size.width
      const y = ((1 - position.y) / 2) * size.height
      button.style.setProperty("--solar-planet-x", `${x}px`)
      button.style.setProperty("--solar-planet-y", `${y}px`)
      button.style.visibility = position.z >= -1 && position.z <= 1 ? "visible" : "hidden"
    })
  })

  return null
}

function OrbitPlanet({ index, status, planetRef, reducedMotion, active, paused }) {
  const orbitRef = useRef(null)
  const radius = 1.75 + index * 0.72
  const angle = index * Math.PI * 0.62

  useFrame((state, delta) => {
    if (active && !reducedMotion && !paused && orbitRef.current) {
      orbitRef.current.rotation.y += delta * 0.075
      state.invalidate()
    }
  })

  const emphasis = status === "past" ? 0.95 : status === "current" ? 1.15 : 0.24
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.009, 4, 96]} />
        <meshBasicMaterial color="#00d2ff" transparent opacity={0.23} />
      </mesh>
      <group ref={orbitRef} rotation={[0, angle, 0]}>
        <mesh ref={planetRef} position={[radius, 0, 0]}>
          <sphereGeometry args={[0.19, 12, 10]} />
          <meshStandardMaterial
            color="#00d2ff"
            emissive="#00d2ff"
            emissiveIntensity={status === "current" ? 1.2 : emphasis}
            roughness={0.34}
            metalness={0.1}
          />
        </mesh>
      </group>
    </>
  )
}

function Sun() {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.83, 20, 16]} />
        <meshBasicMaterial color="#00d2ff" />
      </mesh>
      <mesh scale={1.12}>
        <sphereGeometry args={[0.83, 20, 16]} />
        <meshBasicMaterial color="#00d2ff" transparent opacity={0.12} depthWrite={false} />
      </mesh>
    </group>
  )
}

function OrbitScene({ events, statuses, planetRefs, buttonRefs, reducedMotion, active, pausedPlanetIndex }) {
  return (
    <>
      <SceneFrameRequester active={active} />
      <PlanetProjection planetRefs={planetRefs} buttonRefs={buttonRefs} />
      <ambientLight intensity={0.55} />
      <pointLight color="#00d2ff" intensity={18} distance={12} />
      <group rotation={[-0.38, 0, 0.08]}>
        <Sun />
        {events.map((event, index) => (
          <OrbitPlanet
            key={`${event.date}-${event.title}`}
            index={index}
            status={statuses[index]}
            planetRef={planetRefs[index]}
            reducedMotion={reducedMotion}
            active={active}
            paused={pausedPlanetIndex === index}
          />
        ))}
      </group>
      <OrbitControls
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minDistance={12}
        maxDistance={21}
        minPolarAngle={0.62}
        maxPolarAngle={1.45}
        rotateSpeed={0.28}
        zoomSpeed={0.45}
      />
    </>
  )
}

export default function SolarOrbitLayout({ events, statuses, onOpen, buttonRefs, planetRefs, reducedMotion }) {
  const [visible, setVisible] = useState(false)
  const [hoveredPlanetIndex, setHoveredPlanetIndex] = useState(null)
  const [focusedPlanetIndex, setFocusedPlanetIndex] = useState(null)
  const containerRef = useRef(null)
  const pausedPlanetIndex = focusedPlanetIndex ?? hoveredPlanetIndex

  useEffect(() => {
    const container = containerRef.current
    if (!container || typeof IntersectionObserver === "undefined") return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className={`solar-orbit-wrap${visible ? " is-visible" : ""}`} aria-label="Astrathon event orbits">
      <Canvas
        frameloop="demand"
        camera={{ position: [0, 12, 16], fov: 38 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <OrbitScene
          events={events}
          statuses={statuses}
          planetRefs={planetRefs}
          buttonRefs={buttonRefs}
          reducedMotion={reducedMotion}
          active={visible}
          pausedPlanetIndex={pausedPlanetIndex}
        />
      </Canvas>
      <div className="solar-planet-controls" aria-label="Astrathon event planets">
        {events.map((event, index) => (
          <button
            key={`${event.date}-${event.title}`}
            ref={buttonRefs[index]}
            type="button"
            className={`solar-planet-button solar-status-${statuses[index]}`}
            aria-label={`${event.title}, ${event.date}`}
            onPointerEnter={() => setHoveredPlanetIndex(index)}
            onPointerLeave={() => setHoveredPlanetIndex(current => current === index ? null : current)}
            onFocus={() => setFocusedPlanetIndex(index)}
            onBlur={() => setFocusedPlanetIndex(current => current === index ? null : current)}
            onClick={clickEvent => onOpen(event, clickEvent.currentTarget)}
          >
            <span className="solar-planet-label">{event.title}</span>
          </button>
        ))}
      </div>
      <div className="solar-sun-copy">
        <strong>ASTRATHON 2027</strong>
        <span>30–31 Jan 2027 · 24-Hour Physics Hackathon</span>
      </div>
    </div>
  )
}
