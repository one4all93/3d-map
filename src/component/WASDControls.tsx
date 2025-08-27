import React, { useEffect } from 'react';

type ControlsProps = {
  setMovement: React.Dispatch<React.SetStateAction<{ 
    forward: boolean; 
    backward: boolean; 
    left: boolean; 
    right: boolean; 
    shift: boolean; }>>;
};

const WASDControls: React.FC<ControlsProps> = ({ setMovement }) => {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      setMovement((prev) => {
        switch (event.code) {
          case 'KeyW':
            return { ...prev, forward: true };
          case 'KeyS':
            return { ...prev, backward: true };
          case 'KeyA':
            return { ...prev, left: true };
          case 'KeyD':
            return { ...prev, right: true };
          case 'ShiftLeft':
          case 'ShiftRight':
            return { ...prev, shift: true }; // ✅ Shift 눌림 처리
          default:
            return prev;
        }
      });
    };
    const onKeyUp = (event: KeyboardEvent) => {
      setMovement((prev) => {
        switch (event.code) {
          case 'KeyW':
            return { ...prev, forward: false };
          case 'KeyS':
            return { ...prev, backward: false };
          case 'KeyA':
            return { ...prev, left: false };
          case 'KeyD':
            return { ...prev, right: false };
          case 'ShiftLeft':
          case 'ShiftRight':
            return { ...prev, shift: false }; // ✅ Shift 뗌 처리
          default:
            return prev;
        }
      });
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [setMovement]);

  return null;
};

export default WASDControls;
