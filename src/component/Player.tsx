// src/components/Player.tsx
import React, { useRef , useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { BoxHelper } from 'three';
import { useGLTF } from '@react-three/drei';


const Player: React.FC = () => {
    // 맵 모델 불러오기
    const player = useGLTF('/model/model/porsche_911/scene.gltf');
    const playerRef = useRef<THREE.Group>(null);
    const { camera } = useThree();

    console.log('player',player);

    const x = 0;
    const y = 0.9;
    const z = -2;

    useEffect(() => {
        if (player.scene) {
        const box = new THREE.Box3().setFromObject(player.scene);
        const center = new THREE.Vector3();
        box.getCenter(center);
        player.scene.position.sub(center); // 중심을 원점으로 이동
        }
    }, [player]);

    useFrame(() => {
    if (playerRef.current) {
        const playerPos = playerRef.current.position;
        const playerQuat = playerRef.current.quaternion;

        // const offset = new THREE.Vector3(0, 2, -5); // 위로 2, 뒤로 5
        const offset = new THREE.Vector3(x,y,z); // 위로 2, 뒤로 5
        offset.applyQuaternion(playerQuat); // 자동차 회전 방향에 맞게 적용됨

        const desiredPos = playerPos.clone().add(offset);
        camera.position.lerp(desiredPos, 0.1);
        camera.lookAt(playerPos);
    }
    });


    return (
        <group position={[0,0,0]}>
            <primitive
            ref={playerRef}
            object={player.scene}
            scale={0.015}
            position={[0, 0.23, 0]}
            // rotation={[0, Math.PI , 0]}
            />
        </group>
    );
};

export default Player;
