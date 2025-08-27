import React, { useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import { useBox, usePlane } from '@react-three/cannon';  // usePlane 추가
import * as THREE from 'three';

type BoxProps = {
  size: THREE.Vector3;
  center: THREE.Vector3;
  index: number;
};

const CollisionBox: React.FC<BoxProps> = ({ size, center, index }) => {
  const [ref] = useBox(() => ({
    type: 'Static',
    args: [size.x, size.y, size.z],
    position: [center.x, center.y, center.z],
  }));

  console.log('ref',ref)

  // console.log('CollisionBox :: ',size, center,)
  return null;  
  // return (
  //   <mesh ref={ref} key={index} visible={true}>
  //     <boxGeometry args={[size.x, size.y, size.z]} />
  //     <meshStandardMaterial color="hotpink"  />
  //   </mesh>
  // );
};

const PhysicsBox = () => {
  const [ref] = useBox(() => ({
    mass: 0, // 0이면 고정(static) 오브젝트
    position: [1, 1/2, 1], // 위치
    args: [1, 1, 1], // 박스 크기 (width, height, depth)
  }));

  return (
    <mesh ref={ref} visible={true}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  );
};


const Map: React.FC = () => {
  const { scene } = useGLTF('/model/map/cyberpunk_city/scene.gltf');
  const boundingBox = new THREE.Box3().setFromObject(scene);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();

  boundingBox.getSize(size);
  boundingBox.getCenter(center);

  const collisionMeshes = useMemo(() => {
    const meshes: { size: THREE.Vector3; center: THREE.Vector3 }[] = [];

    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        const box = new THREE.Box3().setFromObject(child);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        if (size.length() > 0.1) {
          meshes.push({ size, center });
        }
      }
    });

    console.log('meshes' , meshes);

    return meshes;
  }, [scene]);

  // 바닥 물리 콜라이더 생성
  const [floorRef] = usePlane(() => ({
    rotation: [-Math.PI / 2, 0, 0], // XY 평면 → XZ 평면으로 회전
    // position: [0,0,0],
    position: [center.x, 0, center.z], // 바닥 위치에 맞춤
    type: 'Static',
  }));

  return (
    <>
      {/* 충돌 박스들 렌더링 */}
      {collisionMeshes.map((data, i) => (
        <CollisionBox key={i} {...data} index={i} />
      ))}

      {/* 장애물 테스트 */}
      {/* <PhysicsBox /> */}

      {/* 실제 맵 렌더링 */}
      <primitive object={scene} scale={1} />

      {/* 물리 바닥 plane 콜라이더 (보이지 않음) */}
      <mesh ref={floorRef} visible={true} />
    </>
  );
};

export default Map;
