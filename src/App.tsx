import React from 'react';
// import logo from './logo.svg';
import './App.css';
// import './Field';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

import Ground from './component/Ground';
import Obstacle from './component/Obstacle';

import Player from './component/Player';

{/** 장애물 랜덤으로 위치 시키게 */}
function getRandom(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function App() {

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

  return (
    <div style={{ width: '100vw', height: '100vh' }}>

      {/* 캔버스 :: 카메라[ 포지션 : xyz / fov(시야각) : 숫자가 클수록 넓음] */}
      <Canvas shadows camera={{ position: [0, 5, 10], fov: 50 }}>
        {/* ambientLight :: 씬 전체에 균일하게 밝기를 주는 조명 (0~1) */}
        <ambientLight intensity={1} />
        {/** directionalLight :: [ 빛 포지션 xyz / 빛강도 (0.5~1) ]*/}
        <directionalLight position={[0, 10, 5]} intensity={1} castShadow/>
        {/** OrbitControls :: 마우스 컨트롤 */}
        {/* <OrbitControls /> */}

        {/* 바닥은 3D 씬 안에 포함되어야함 */}
        <Ground/>

        {/* 자동차 모델 :: 카메라 시점이 자동차에 있어야함 */}
        <Player/>
        {/* {obstacles.map(({ position, scale }, i) => (
          <Obstacle key={i} position={position} scale={scale} />
        ))} */}
        {/*<Obstacle/>*/}
      </Canvas>

    </div>

  );
}

export default App;
