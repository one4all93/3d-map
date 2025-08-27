import { usePlane } from '@react-three/cannon';
import * as THREE from 'three';

const Ground = () => {
    const [ref] = usePlane(() => ({
        position: [0, 0, 0],
        rotation: [-Math.PI / 2, 0, 0],
        type: 'Static',
    }));

    // const box = new THREE.Box3().setFromObject(scene);
    // const size = new THREE.Vector3();
    // box.getSize(size); // size.x, size.y, size.z가 맵 전체 크기

  return (
        <mesh ref={ref} visible={false} receiveShadow>
        <planeGeometry args={[100, 100]} />
        {/* <meshStandardMaterial color="green" transparent opacity={0}/> */}
        </mesh>
  );
};

export default Ground;
