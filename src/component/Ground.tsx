// src/components/Ground.tsx
import React from 'react';
import { usePlane } from '@react-three/cannon';
import { MeshStandardMaterial } from 'three';

import { useGLTF } from '@react-three/drei';

const Ground: React.FC = () => {
  // 맵 모델 불러오기
  const map = useGLTF('/model/map/cyberpunk_city/scene.gltf');

  return (
    <primitive object={map.scene} scale={5} />
  );
};

export default Ground;
