import React, { useEffect , useState } from 'react';
import './App.css';
// import './Field';
import { Physics } from '@react-three/cannon';
import { Canvas } from '@react-three/fiber';
import { Environment , OrbitControls , PointerLockControls } from '@react-three/drei';
import CameraLogger from './component/CameraLogger';

import WASDControls from './component/WASDControls'

import Ground from './component/Ground'
import Map from './component/Map';
import Obstacle from './component/Obstacle';

import Player from './component/Player';
import FpsPlayer from './component/FpsPlayer';

{/** 장애물 랜덤으로 위치 시키게 */}
function getRandom(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function App() {

    const [movement, setMovement] = useState({
      forward: false,
      backward: false,
      left: false,
      right: false,
      shift: false,
    });

  // 장애물 10개 랜덤 생성
  // const obstacles = Array.from({ length: 20 }, () => ({
  //   position: [
  //     getRandom(0, 20),
  //     0.5, // 바닥 위
  //     getRandom(0, 10),
  //   ] as [number, number, number],
  //   scale: [
  //     getRandom(0.5, 2),
  //     getRandom(0.5, 2),
  //     getRandom(0.5, 2),
  //   ] as [number, number, number],
  // }));

  // 카메라 xyz값 
  const x = 0;
  const y = 0.5;
  const z = 5;

  // 빛xyz값
  const lx = 5;
  const ly = 10;
  const lz = 5;
  const intensity = 1.2;

  return (
    <div style={{ width: '100vw', height: '100vh' }}>

      {/* 캔버스 :: 카메라[ 포지션 : xyz / fov(시야각) : 숫자가 클수록 넓음] */}
      <Canvas shadows camera={{ position: [x,y,z], near: 0.01 , far: 1000 , fov: 50 }}>
        {/* ambientLight :: 씬 전체에 균일하게 밝기를 주는 조명 (0~1) */}
        <ambientLight intensity={0.3} />
        {/** directionalLight :: [ 빛 포지션 xyz / 빛강도 (0.5~1) ]*/}
        <directionalLight position={[lx,ly,lz]} intensity={intensity} castShadow/>
        {/* <pointLight position={[0, 5, 0]} intensity={2} color={'cyan'} /> */}
        <Environment preset="city" />
        <Physics gravity={[0, -25, 0]} allowSleep={false}>
          {/** OrbitControls :: 마우스 컨트롤 */}
          {/* <OrbitControls /> */}
          {/* 마우스 fps시점 지원 */}
          <PointerLockControls />
          {/* wasd 컨트롤 */}
          <WASDControls setMovement={setMovement}/>
          <FpsPlayer movement={movement}/>

          {/* 바닥은 3D 씬 안에 포함되어야함 */}
          <Map/>
        </Physics>
        {/* <CameraLogger /> */}


        {/* 자동차 모델 :: 카메라 시점이 자동차에 있어야함 */}
        {/* <Player/> */}
        {/* {obstacles.map(({ position, scale }, i) => (
          <Obstacle key={i} position={position} scale={scale} />
        ))} */}
        {/*<Obstacle/>*/}
      </Canvas>

    </div>

  );
}

export default App;
