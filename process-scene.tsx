"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { ContactShadows, Html, OrbitControls, RoundedBox } from "@react-three/drei"
import { useEffect, useMemo, useRef, useState, type ComponentRef } from "react"
import * as THREE from "three"

type OrbitControlsImpl = ComponentRef<typeof OrbitControls>
import { stageOrder, type StageId } from "@/lib/content"
import { cn } from "@/lib/utils"

const COLORS = {
  metal: "#c7d3d0",
  metalDark: "#8fa19d",
  frame: "#145b50",
  pipe: "#5e7f78",
  active: "#16865d",
  glow: "#72c99a",
  aqua: "#bdedf0",
  feed: "#3b4a47",
}

type Vec3 = [number, number, number]

const stagePositions: Record<StageId, Vec3> = {
  activation: [-4.2, 0, 0],
  catalyst: [-2.4, 0, 0],
  reactor: [-0.6, 0, 0],
  furnace: [1.3, 0, 0],
  separation: [3.2, 0, 0],
  desulfurization: [5.2, 0, -1.3],
  oxidation: [5.2, 0, 1.3],
}
const feedPosition: Vec3 = [-6.3, 0, 0]

const pipeSegments: { from: Vec3; to: Vec3; dest: StageId }[] = [
  { from: feedPosition, to: stagePositions.activation, dest: "activation" },
  { from: stagePositions.activation, to: stagePositions.catalyst, dest: "catalyst" },
  { from: stagePositions.catalyst, to: stagePositions.reactor, dest: "reactor" },
  { from: stagePositions.reactor, to: stagePositions.furnace, dest: "furnace" },
  { from: stagePositions.furnace, to: stagePositions.separation, dest: "separation" },
  { from: stagePositions.separation, to: stagePositions.desulfurization, dest: "desulfurization" },
  { from: stagePositions.separation, to: stagePositions.oxidation, dest: "oxidation" },
]

export type ProcessSceneProps = {
  active: StageId | null
  onSelect: (id: StageId) => void
  resetSignal: number
  labels: Record<StageId, string>
  feedLabel: string
}

export default function ProcessScene({ active, onSelect, resetSignal, labels, feedLabel }: ProcessSceneProps) {
  const controls = useRef<OrbitControlsImpl>(null)

  useEffect(() => {
    if (resetSignal > 0) controls.current?.reset()
  }, [resetSignal])

  const activeIndex = active ? stageOrder.indexOf(active) : -1

  return (
    <Canvas
      camera={{ position: [3, 7, 11], fov: 42 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onPointerMissed={() => {}}
    >
      <hemisphereLight args={[COLORS.aqua, "#ddf4e5", 0.9]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[6, 10, 6]} intensity={1.6} />
      <directionalLight position={[-6, 4, -4]} intensity={0.5} color={COLORS.aqua} />

      <group position={[-0.2, -0.6, 0]}>
        <Platform />
        <FeedTank label={feedLabel} />
        {pipeSegments.map((seg, i) => (
          <Pipe key={i} from={seg.from} to={seg.to} live={activeIndex >= stageOrder.indexOf(seg.dest)} />
        ))}
        {stageOrder.map((id, i) => (
          <StageUnit
            key={id}
            id={id}
            index={i}
            label={labels[id]}
            active={active === id}
            done={activeIndex > i}
            onSelect={onSelect}
          />
        ))}
      </group>

      <ContactShadows position={[0, -0.62, 0]} opacity={0.35} scale={22} blur={2.4} far={6} color={COLORS.frame} />
      <OrbitControls
        ref={controls}
        makeDefault
        enablePan={false}
        minDistance={6}
        maxDistance={22}
        minPolarAngle={0.2}
        maxPolarAngle={Math.PI / 2.1}
        target={[0, 0.8, 0]}
      />
    </Canvas>
  )
}

function Platform() {
  return (
    <group>
      <RoundedBox args={[15, 0.25, 5]} radius={0.08} position={[0, -0.12, 0]}>
        <meshStandardMaterial color={COLORS.metalDark} metalness={0.5} roughness={0.5} />
      </RoundedBox>
      {[-7.2, 7.2].map((x) =>
        [-2.3, 2.3].map((z) => (
          <mesh key={`${x}${z}`} position={[x, 1.4, z]}>
            <boxGeometry args={[0.08, 3, 0.08]} />
            <meshStandardMaterial color={COLORS.frame} metalness={0.4} roughness={0.6} />
          </mesh>
        )),
      )}
    </group>
  )
}

function FeedTank({ label }: { label: string }) {
  return (
    <group position={feedPosition}>
      <mesh position={[0, 0.7, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.6, 0.6, 1.8, 32]} />
        <meshStandardMaterial color={COLORS.feed} metalness={0.6} roughness={0.4} />
      </mesh>
      <Html position={[0, 1.7, 0]} center zIndexRange={[10, 0]}>
        <span className="pointer-events-none whitespace-nowrap rounded-full bg-foreground px-2.5 py-1 text-[11px] font-semibold text-background">
          {label}
        </span>
      </Html>
    </group>
  )
}

function useHighlight(active: boolean, done: boolean) {
  const ref = useRef<THREE.MeshStandardMaterial>(null)
  useFrame(({ clock }) => {
    const m = ref.current
    if (!m) return
    const target = active ? 0.35 + Math.sin(clock.elapsedTime * 3) * 0.15 : done ? 0.12 : 0
    m.emissiveIntensity = THREE.MathUtils.lerp(m.emissiveIntensity, target, 0.12)
  })
  return ref
}

function StageMaterial({ active, done }: { active: boolean; done: boolean }) {
  const ref = useHighlight(active, done)
  return (
    <meshStandardMaterial
      ref={ref}
      color={active ? "#e3f6ec" : COLORS.metal}
      emissive={COLORS.active}
      emissiveIntensity={0}
      metalness={0.55}
      roughness={0.3}
    />
  )
}

function StageUnit({
  id,
  index,
  label,
  active,
  done,
  onSelect,
}: {
  id: StageId
  index: number
  label: string
  active: boolean
  done: boolean
  onSelect: (id: StageId) => void
}) {
  const [hovered, setHovered] = useState(false)
  const pos = stagePositions[id]

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : ""
    return () => {
      document.body.style.cursor = ""
    }
  }, [hovered])

  const labelHeight = { activation: 1.8, catalyst: 2.2, reactor: 2.9, furnace: 2.9, separation: 4.1, desulfurization: 2.4, oxidation: 2.4 }[id]

  return (
    <group
      position={pos}
      onClick={(e) => {
        e.stopPropagation()
        onSelect(id)
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHovered(true)
      }}
      onPointerOut={() => setHovered(false)}
      scale={hovered && !active ? 1.03 : 1}
    >
      <StageGeometry id={id} active={active} done={done} />
      <Html position={[0, labelHeight, 0]} center zIndexRange={[20, 0]}>
        <button
          type="button"
          onClick={() => onSelect(id)}
          aria-label={label}
          className={cn(
            "flex min-h-8 items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-1 text-[11px] font-semibold shadow-sm transition-colors",
            active
              ? "border-primary bg-primary text-primary-foreground"
              : "border-background/80 bg-background/85 text-foreground backdrop-blur hover:bg-accent",
          )}
        >
          <span
            className={cn(
              "flex size-5 items-center justify-center rounded-full text-[10px]",
              active ? "bg-background text-primary" : "bg-primary text-primary-foreground",
            )}
          >
            {index + 1}
          </span>
          <span className="hidden sm:inline">{label}</span>
        </button>
      </Html>
    </group>
  )
}

function StageGeometry({ id, active, done }: { id: StageId; active: boolean; done: boolean }) {
  const mat = <StageMaterial active={active} done={done} />
  switch (id) {
    case "activation":
      return (
        <group>
          <RoundedBox args={[1.3, 0.9, 1.2]} radius={0.06} position={[0, 0.75, 0]}>
            {mat}
          </RoundedBox>
          <mesh position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.2, 0.55, 0.4, 4]} />
            <meshStandardMaterial color={COLORS.metalDark} metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[0.75, 0.75, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.18, 0.18, 0.3, 20]} />
            <meshStandardMaterial color={COLORS.frame} metalness={0.4} roughness={0.5} />
          </mesh>
        </group>
      )
    case "catalyst":
      return (
        <group>
          <mesh position={[0, 0.85, 0]}>
            <cylinderGeometry args={[0.42, 0.42, 1.5, 32]} />
            {mat}
          </mesh>
          <mesh position={[0, 1.7, 0]}>
            <sphereGeometry args={[0.42, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            {mat}
          </mesh>
          <mesh position={[0.5, 1.3, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.06, 0.06, 0.5, 12]} />
            <meshStandardMaterial color={COLORS.active} />
          </mesh>
        </group>
      )
    case "reactor":
      return (
        <group>
          {[-0.35, 0.35].map((z) => (
            <mesh key={z} position={[0, 1.25, z]}>
              <cylinderGeometry args={[0.28, 0.28, 2.3, 28]} />
              {mat}
            </mesh>
          ))}
          <mesh position={[0, 2.45, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.9, 12]} />
            <meshStandardMaterial color={COLORS.pipe} metalness={0.5} roughness={0.4} />
          </mesh>
        </group>
      )
    case "furnace":
      return (
        <group>
          <RoundedBox args={[1.4, 1.4, 1.3]} radius={0.08} position={[0, 0.75, 0]}>
            {mat}
          </RoundedBox>
          <mesh position={[0.35, 2, -0.3]}>
            <cylinderGeometry args={[0.16, 0.2, 1.2, 20]} />
            <meshStandardMaterial color={COLORS.metalDark} metalness={0.5} roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.6, 0.66]}>
            <planeGeometry args={[0.6, 0.35]} />
            <meshStandardMaterial
              color="#ffb070"
              emissive="#ff8a3d"
              emissiveIntensity={active ? 1.2 : 0.25}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      )
    case "separation":
      return (
        <group>
          <mesh position={[0, 1.8, 0]}>
            <cylinderGeometry args={[0.45, 0.5, 3.6, 32]} />
            {mat}
          </mesh>
          {[0.8, 1.6, 2.4, 3.2].map((y) => (
            <mesh key={y} position={[0, y, 0]}>
              <torusGeometry args={[0.5, 0.035, 8, 32]} />
              <meshStandardMaterial color={COLORS.frame} metalness={0.4} roughness={0.5} />
            </mesh>
          ))}
        </group>
      )
    case "desulfurization":
      return (
        <group>
          <mesh position={[0, 0.9, 0]}>
            <cylinderGeometry args={[0.5, 0.5, 1.6, 32]} />
            {mat}
          </mesh>
          <mesh position={[0, 1.75, 0]}>
            <sphereGeometry args={[0.5, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            {mat}
          </mesh>
        </group>
      )
    case "oxidation":
      return (
        <group>
          <mesh position={[0, 0.95, 0]}>
            <cylinderGeometry args={[0.55, 0.45, 1.7, 32]} />
            {mat}
          </mesh>
          <mesh position={[0, 0.05, 0]}>
            <cylinderGeometry args={[0.15, 0.3, 0.2, 20]} />
            <meshStandardMaterial color={COLORS.metalDark} />
          </mesh>
        </group>
      )
  }
}

function Pipe({ from, to, live }: { from: Vec3; to: Vec3; live: boolean }) {
  const curve = useMemo(() => {
    const y = 0.55
    const a = new THREE.Vector3(from[0] + 0.5, y, from[2])
    const b = new THREE.Vector3(to[0] - 0.5, y, to[2])
    const mid = a.clone().lerp(b, 0.5)
    mid.y += 0.35
    return new THREE.CatmullRomCurve3([a, mid, b])
  }, [from, to])

  const arrow = useMemo(() => {
    const p = curve.getPointAt(0.5)
    const tangent = curve.getTangentAt(0.5)
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent)
    return { p, q }
  }, [curve])

  return (
    <group>
      <mesh>
        <tubeGeometry args={[curve, 32, 0.07, 12, false]} />
        <meshStandardMaterial
          color={live ? COLORS.active : COLORS.pipe}
          emissive={COLORS.glow}
          emissiveIntensity={live ? 0.25 : 0}
          metalness={0.5}
          roughness={0.35}
        />
      </mesh>
      <mesh position={arrow.p} quaternion={arrow.q}>
        <coneGeometry args={[0.16, 0.32, 16]} />
        <meshStandardMaterial color={live ? COLORS.glow : COLORS.metalDark} emissive={COLORS.glow} emissiveIntensity={live ? 0.5 : 0} />
      </mesh>
      {live && <FlowParticles curve={curve} />}
    </group>
  )
}

function FlowParticles({ curve, count = 5 }: { curve: THREE.Curve<THREE.Vector3>; count?: number }) {
  const refs = useRef<(THREE.Mesh | null)[]>([])
  useFrame(({ clock }) => {
    refs.current.forEach((m, i) => {
      if (!m) return
      const t = (clock.elapsedTime * 0.35 + i / count) % 1
      m.position.copy(curve.getPointAt(t))
    })
  })
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <mesh key={i} ref={(el) => {
            refs.current[i] = el
          }}>
          <sphereGeometry args={[0.1, 14, 14]} />
          <meshStandardMaterial color={COLORS.aqua} emissive={COLORS.glow} emissiveIntensity={0.9} transparent opacity={0.9} />
        </mesh>
      ))}
    </>
  )
}
