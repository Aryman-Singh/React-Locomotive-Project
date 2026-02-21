import React, { useEffect, useRef, useState } from "react";
import canvasimage from "./canvasimage";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Canvs = ({ details }) => {
  const { startIndex, numImages, duration, size, top, left, zIndex } = details;
  const [Index, setIndex] = useState({ value: startIndex });
  const cavasRef = useRef(null);

  
  useGSAP(() => {
    gsap.to(Index, {
      value: startIndex + numImages - 1,
      duration: duration,
      repeat: -1,
      ease: "linear",
      onUpdate: () => {
        setIndex({ value: Math.round(Index.value) });
      },
    });

    gsap.from(cavasRef.current, {
      opacity: 0,
      duration: 1,
      ease: "power2.inOut",
    });
  });

 
  useEffect(() => {
    const scale = window.devicePixelRatio;
    const canvas = cavasRef.current;
    const ctx = canvas.getContext("2d");
    const img = new Image();

    img.src = canvasimage[Index.value];
    img.onload = () => {
      const displayWidth = canvas.offsetWidth;
      const displayHeight = canvas.offsetHeight;

      canvas.width = displayWidth * scale;
      canvas.height = displayHeight * scale;

      canvas.style.width = displayWidth + "px";
      canvas.style.height = displayHeight + "px";

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(scale, scale);

      ctx.clearRect(0, 0, displayWidth, displayHeight);
      ctx.drawImage(img, 0, 0, displayWidth, displayHeight);
    };
  }, [Index]);

  return (
    <canvas
      data-scroll
      data-scroll-speed={Math.random().toFixed(1)}
      ref={cavasRef}
      className="absolute"
      style={{
        width: `${size * 1.2}px`,
        height: `${size * 1.2}px`,
        top: `${top}%`,
        left: `${left}%`,
        zIndex: `${zIndex}`,
      }}
      id="canvas"
    ></canvas>
  );
};

export default Canvs;
