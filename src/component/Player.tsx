// src/components/Player.tsx
import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

import { useGLTF } from '@react-three/drei';

const Player: React.FC = () => {
    // 맵 모델 불러오기
    const player = useGLTF('/model/model/porsche_911/scene.gltf');
    const playerRef = useRef<THREE.Group>(null);
    const { camera } = useThree();

    useFrame(() => {
        if (playerRef.current) {
        const playerPos = playerRef.current.position;
        const offset = new THREE.Vector3(0, 2, 5); // 카메라가 뒤쪽 위에 위치
        const desiredPos = playerPos.clone().add(offset);

        camera.position.lerp(desiredPos, 0.1); // 부드럽게 이동
        camera.lookAt(playerPos); // 모델 바라보기
        }
    });

    return (
        <primitive
        ref={playerRef}
        object={player.scene}
        scale={0.015}
        position={[0, 0.23, 0]}
        />
    );
};

export default Player;
