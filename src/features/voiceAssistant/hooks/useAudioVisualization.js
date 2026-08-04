import { useEffect, useRef, useState } from "react";

export const useAudioVisualization = ({ isActive }) => {
  const intervalRef = useRef(null);
  const [audioData, setAudioData] = useState(Array(64).fill(0))

  useEffect(() => {
    if (isActive) {
      let waveOffset = 0;
      intervalRef.current = setInterval(() => {
        waveOffset += 0.1;
        setAudioData((prev) =>
          prev.map((_, index) => {
            const waveHeight = Math.sin(index * 0.2 + waveOffset) * 30 + 50;
            const randomVariation = Math.random() * 20;
            return Math.max(waveHeight + randomVariation, 10);
          })
        );
      }, 150);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, setAudioData]);


  return { audioData }
};
