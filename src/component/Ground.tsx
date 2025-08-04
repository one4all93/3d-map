// src/components/Ground.tsx
import React from 'react';
import { usePlane } from '@react-three/cannon';
import { MeshStandardMaterial } from 'three';

const Ground: React.FC = () => {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[100, 100]} />
      <meshStandardMaterial color="lightgreen" />
    </mesh>
  );
};

export default Ground;
