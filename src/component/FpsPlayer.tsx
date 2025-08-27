import React from 'react';
import { useSphere } from '@react-three/cannon';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

type MovementState = {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  shift: boolean;
};

type FpsPlayerProps = {
  movement: MovementState;
};

const FpsPlayer: React.FC<FpsPlayerProps> = ({ movement }) => {
  const { camera } = useThree();
  
  const [ref, api] = useSphere(() => ({
    mass: 1,
    args: [0.1],
    position: [0, 0.3, 0],
    fixedRotation: true,
  }));

  useFrame(() => {
    const direction = new THREE.Vector3();
    if (movement.forward) direction.z -= 1;
    if (movement.backward) direction.z += 1;
    if (movement.left) direction.x -= 1;
    if (movement.right) direction.x += 1;
    direction.normalize();

    const moveDir = direction.applyQuaternion(camera.quaternion);
    moveDir.y = 0;
    moveDir.normalize();

    // 기본 걸음 3 // shift누르면 3.8로 변경되게
    const speed = movement.shift ? 4 : 3;
    api.velocity.set(moveDir.x * speed, 0, moveDir.z * speed);

    // ref가 존재할 때만 카메라 위치 동기화
    if (ref.current) {
      ref.current.getWorldPosition(camera.position);
    //   camera.position.y += 0.5; // 눈높이 보정
    }
  });

    return null; // 시각적 mesh 제거

    // return (
    //     <mesh ref={ref}>
    //         <sphereGeometry args={[0.1, 16, 16]} />
    //         <meshStandardMaterial color="red" wireframe />
    //     </mesh>
    // );
};

export default FpsPlayer;
