import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

const TEAL = new THREE.Color('#00D4AA');
const VIOLET = new THREE.Color('#7F77DD');
const RADIUS = 1.55;

/** Points spread evenly over a unit sphere (Fibonacci lattice), coloured teal at the top fading to violet at the bottom. */
function fibonacciSphere(count: number) {
  const base = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const color = new THREE.Color();
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count;
    const r = Math.sqrt(1 - y * y);
    const theta = i * 2.399963;
    base.set([Math.cos(theta) * r, y, Math.sin(theta) * r], i * 3);
    color.copy(VIOLET).lerp(TEAL, (y + 1) / 2);
    colors.set([color.r, color.g, color.b], i * 3);
  }
  return { base, colors };
}

/** A soft round dot, so points render as glowing circles instead of squares. */
function useDotTexture() {
  return useMemo(() => {
    const size = 64;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.35, 'rgba(255,255,255,0.85)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);
}

interface SceneProps {
  count: number;
  reduced: boolean;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}

function Scene({ count, reduced, pointer }: SceneProps) {
  const group = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Points>(null);
  const core = useRef<THREE.Points>(null);
  const ring = useRef<THREE.Mesh>(null);
  const smooth = useRef({ x: 0, y: 0 });
  const dot = useDotTexture();

  const outer = useMemo(() => fibonacciSphere(count), [count]);
  const inner = useMemo(() => fibonacciSphere(Math.round(count / 4)), [count]);
  const outerPositions = useMemo(() => new Float32Array(outer.base.length), [outer]);
  const innerPositions = useMemo(() => inner.base.map(v => v * 0.55), [inner]);

  useFrame(({ clock }) => {
    const t = reduced ? 1.2 : clock.getElapsedTime();

    // Breathing surface: each point moves in and out along its normal in a slow travelling wave.
    const { base } = outer;
    for (let i = 0; i < base.length; i += 3) {
      const x = base[i], y = base[i + 1], z = base[i + 2];
      const k = RADIUS * (1 + 0.075 * Math.sin(x * 4 + t * 1.4) * Math.cos(y * 4 + t * 0.9) + 0.03 * Math.sin(z * 6 - t * 2));
      outerPositions[i] = x * k;
      outerPositions[i + 1] = y * k;
      outerPositions[i + 2] = z * k;
    }
    if (shell.current) shell.current.geometry.attributes.position.needsUpdate = true;

    // Ease towards the cursor, and turn and shrink a little as the visitor scrolls past the hero.
    smooth.current.x += (pointer.current.x - smooth.current.x) * 0.05;
    smooth.current.y += (pointer.current.y - smooth.current.y) * 0.05;
    const scroll = Math.min(window.scrollY / window.innerHeight, 1.2);

    if (group.current) {
      group.current.rotation.y = t * 0.12 + smooth.current.x * 0.7 + scroll * 1.6;
      group.current.rotation.x = smooth.current.y * 0.4 + scroll * 0.5;
      group.current.scale.setScalar(1 - scroll * 0.25);
    }
    if (core.current) core.current.rotation.y = -t * 0.35;
    if (ring.current) ring.current.rotation.z = t * 0.25;
  });

  return (
    <group ref={group}>
      <points ref={shell}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[outerPositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[outer.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial map={dot} vertexColors size={0.055} sizeAttenuation transparent depthWrite={false} opacity={0.95} />
      </points>

      <points ref={core}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[innerPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial map={dot} color={VIOLET} size={0.04} sizeAttenuation transparent depthWrite={false} opacity={0.6} />
      </points>

      <mesh ref={ring} rotation={[1.15, 0.2, 0]}>
        <torusGeometry args={[RADIUS * 1.38, 0.006, 8, 200]} />
        <meshBasicMaterial color={VIOLET} transparent opacity={0.7} />
      </mesh>
      <mesh rotation={[1.4, -0.5, 0.3]}>
        <torusGeometry args={[RADIUS * 1.22, 0.004, 8, 200]} />
        <meshBasicMaterial color={TEAL} transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

interface ParticleSphereProps {
  /** False while the hero is off screen: the scene stops rendering to save battery. */
  active: boolean;
  /** Draw one still frame instead of animating. */
  reduced: boolean;
}

export default function ParticleSphere({ active, reduced }: ParticleSphereProps) {
  const pointer = useRef({ x: 0, y: 0 });
  const count = useMemo(() => (window.innerWidth < 768 ? 1100 : 2400), []);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5.6], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      frameloop={active && !reduced ? 'always' : 'demand'}
      aria-hidden="true"
    >
      <Scene count={count} reduced={reduced} pointer={pointer} />
    </Canvas>
  );
}
