import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, Line, OrbitControls, Stars, Text } from '@react-three/drei';
import { Suspense, useEffect, useMemo, useRef, type RefObject } from 'react';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { useEmbeddingStore } from '../store/useEmbeddingStore';
import type { WordEmbedding } from '../types/embedding';

const GlobeShell = () => {
  const shellRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (shellRef.current) {
      shellRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <group>
      <mesh ref={shellRef}>
        <sphereGeometry args={[3.2, 96, 96]} />
        <meshStandardMaterial
          color="#14303a"
          transparent
          opacity={0.17}
          roughness={0.28}
          metalness={0.1}
          depthWrite={false}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[3.22, 64, 64]} />
        <meshBasicMaterial color="#5be4c7" wireframe transparent opacity={0.08} depthWrite={false} />
      </mesh>
      <Line points={[[-3.5, 0, 0], [3.5, 0, 0]]} color="#ff8066" lineWidth={1} transparent opacity={0.22} />
      <Line points={[[0, -3.5, 0], [0, 3.5, 0]]} color="#5be4c7" lineWidth={1} transparent opacity={0.22} />
      <Line points={[[0, 0, -3.5], [0, 0, 3.5]]} color="#7db7ff" lineWidth={1} transparent opacity={0.22} />
    </group>
  );
};

const Endpoint = ({ entry }: { entry: WordEmbedding }) => {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (ref.current) {
      const pulse = 1 + Math.sin(clock.elapsedTime * 3 + entry.createdAt * 0.001) * 0.16;
      ref.current.scale.setScalar(pulse);
    }
  });

  return (
    <mesh ref={ref} position={entry.position} frustumCulled={false} renderOrder={8}>
      <sphereGeometry args={[0.085, 24, 24]} />
      <meshStandardMaterial
        color={entry.color}
        emissive={entry.color}
        emissiveIntensity={1.6}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
};

const AnimatedVector = ({ entry }: { entry: WordEmbedding }) => {
  const shaftRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const coneRef = useRef<THREE.Mesh>(null);
  const progressRef = useRef(0);

  const { length, quaternion } = useMemo(() => {
    const end = new THREE.Vector3(...entry.position);
    const direction = end.clone().normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction);

    return {
      length: end.length(),
      quaternion: q,
    };
  }, [entry.position]);

  useFrame((_, delta) => {
    progressRef.current = Math.min(1, progressRef.current + delta * 1.85);
    const progress = THREE.MathUtils.smootherstep(progressRef.current, 0, 1);
    const visibleLength = length * progress;
    const shaftCenter = Math.max(visibleLength / 2, 0.001);

    if (shaftRef.current) {
      shaftRef.current.position.y = shaftCenter;
      shaftRef.current.scale.y = Math.max(progress, 0.001);
    }

    if (glowRef.current) {
      glowRef.current.position.y = shaftCenter;
      glowRef.current.scale.y = Math.max(progress, 0.001);
    }

    if (coneRef.current) {
      coneRef.current.visible = progress > 0.08;
      coneRef.current.position.y = Math.max(0.12, visibleLength - 0.12);
      coneRef.current.scale.setScalar(0.82 + progress * 0.18);
    }
  });

  return (
    <group quaternion={quaternion}>
      {/* Vector rendering uses very thin animated cylinders so the arrow grows
          from the globe center while staying stable during orbit controls. */}
      <mesh ref={glowRef} frustumCulled={false} renderOrder={6} scale={[1, 0.001, 1]}>
        <cylinderGeometry args={[0.024, 0.024, length, 16]} />
        <meshBasicMaterial
          color={entry.color}
          transparent
          opacity={0.28}
          blending={THREE.AdditiveBlending}
          depthTest={false}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={shaftRef} frustumCulled={false} renderOrder={7} scale={[1, 0.001, 1]}>
        <cylinderGeometry args={[0.008, 0.008, length, 12]} />
        <meshBasicMaterial
          color={entry.color}
          transparent
          opacity={1}
          blending={THREE.AdditiveBlending}
          depthTest={false}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={coneRef} visible={false} frustumCulled={false} renderOrder={8}>
        <coneGeometry args={[0.052, 0.18, 20]} />
        <meshBasicMaterial
          color={entry.color}
          transparent
          opacity={0.95}
          blending={THREE.AdditiveBlending}
          depthTest={false}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
};

const VectorArrow = ({ entry, visible }: { entry: WordEmbedding; visible: boolean }) => {
  if (!visible) {
    return <Endpoint entry={entry} />;
  }

  return (
    <group>
      <AnimatedVector entry={entry} />
      <Endpoint entry={entry} />
    </group>
  );
};

const WordLabel = ({ entry }: { entry: WordEmbedding }) => {
  const position = useMemo(
    () => new THREE.Vector3(...entry.position).normalize().multiplyScalar(3.55),
    [entry.position],
  );

  return (
    <Text
      position={position}
      fontSize={0.18}
      color="#eefdf9"
      anchorX="center"
      anchorY="middle"
      outlineColor="#061014"
      outlineWidth={0.018}
    >
      {entry.word}
    </Text>
  );
};

const CameraReset = ({ controlsRef }: { controlsRef: RefObject<OrbitControlsImpl> }) => {
  const resetKey = useEmbeddingStore((state) => state.cameraResetKey);
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(4.4, 3.4, 6.2);
    camera.lookAt(0, 0, 0);
    controlsRef.current?.target.set(0, 0, 0);
    controlsRef.current?.update();
  }, [camera, controlsRef, resetKey]);

  return null;
};

const SceneContent = () => {
  const words = useEmbeddingStore((state) => state.words);
  const labelsVisible = useEmbeddingStore((state) => state.labelsVisible);
  const vectorsVisible = useEmbeddingStore((state) => state.vectorsVisible);
  const controlsRef = useRef<OrbitControlsImpl>(null);

  return (
    <>
      <color attach="background" args={['#081014']} />
      <fog attach="fog" args={['#081014', 8, 16]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 6, 4]} intensity={1.6} color="#effff9" />
      <pointLight position={[-3, -2, -4]} intensity={4} color="#ff8066" />
      <Stars radius={60} depth={24} count={1700} factor={3.2} saturation={0.2} fade speed={0.35} />
      <GlobeShell />
      <mesh>
        <sphereGeometry args={[0.045, 24, 24]} />
        <meshStandardMaterial color="#ffffff" emissive="#5be4c7" emissiveIntensity={1.4} />
      </mesh>
      {words.map((entry) => (
        <group key={entry.id}>
          <VectorArrow entry={entry} visible={vectorsVisible} />
          {labelsVisible ? <WordLabel entry={entry} /> : null}
        </group>
      ))}
      {words.length === 0 ? (
        <Html center>
          <div className="w-[220px] rounded-md border border-white/10 bg-black/35 px-4 py-3 text-center text-sm text-slate-300 backdrop-blur-md">
            Add words to project local embeddings into 3D space.
          </div>
        </Html>
      ) : null}
      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.7}
        zoomSpeed={0.8}
        panSpeed={0.65}
        minDistance={4.8}
        maxDistance={12}
      />
      <CameraReset controlsRef={controlsRef} />
    </>
  );
};

export const GlobeScene = () => {
  return (
    <Canvas camera={{ position: [4.4, 3.4, 6.2], fov: 48 }} dpr={[1, 1.75]} performance={{ min: 0.5 }}>
      <Suspense fallback={null}>
        <SceneContent />
      </Suspense>
    </Canvas>
  );
};
