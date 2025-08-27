// src/components/CameraLogger.tsx
import { useThree, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useRef } from 'react';

const CameraLogger = () => {
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);

  useFrame(() => {
    if (controlsRef.current) {
      console.log('📷 Camera Position:', camera.position.toArray());
      console.log('🎯 Camera Target:', controlsRef.current.target.toArray());
    }
  });

  return <OrbitControls ref={controlsRef} />;
};

export default CameraLogger;
