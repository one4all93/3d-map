import React from 'react';

type ObstacleProps = {
  position?: [number, number, number];
  scale?: [number, number, number];
  color?: [String, String, String];
};

const Obstacle: React.FC<ObstacleProps> = ({
    position = [0,0.5,0],
    scale = [1,1,1],
    color = ['red','blue','yellow']
})=> {
    return(
        <mesh position={position} scale={scale} castShadow receiveShadow>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="red" />
        </mesh> 
    )
};

// const Obstacle: React.FC = () => {
//   return (
//     <mesh position={[2, 0.5, 0]} castShadow receiveShadow>
//       <boxGeometry args={[1, 1, 1]} />
//       <meshStandardMaterial color="red" />
//     </mesh>
//   );
// };

export default Obstacle;
