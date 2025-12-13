import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Target = (props) => {
  const targetRef = useRef();

  useGSAP(() => {
    gsap.to(targetRef.current.position, {
      y: targetRef.current.position.y + 0.5,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
    });
  });

  return (
    <group {...props} ref={targetRef} rotation={[0, Math.PI / 5, 0]} scale={1.5}>
      {/* Target stand base */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.3, 0.4, 0.2, 32]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Target stand pole */}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 1.4, 16]} />
        <meshStandardMaterial color="#16213e" metalness={0.6} roughness={0.3} />
      </mesh>
      
      {/* Target board - outer ring (red) */}
      <mesh position={[0, 1, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.05, 32]} />
        <meshStandardMaterial color="#e94560" metalness={0.3} roughness={0.5} />
      </mesh>
      
      {/* Target board - middle ring (white) */}
      <mesh position={[0, 1, 0.03]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.35, 0.35, 0.02, 32]} />
        <meshStandardMaterial color="#f1f1f1" metalness={0.2} roughness={0.6} />
      </mesh>
      
      {/* Target board - inner ring (red) */}
      <mesh position={[0, 1, 0.05]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.02, 32]} />
        <meshStandardMaterial color="#e94560" metalness={0.3} roughness={0.5} />
      </mesh>
      
      {/* Target board - bullseye (yellow) */}
      <mesh position={[0, 1, 0.07]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.02, 32]} />
        <meshStandardMaterial color="#ffc107" metalness={0.4} roughness={0.4} />
      </mesh>
    </group>
  );
};

export default Target;
