import { useRef } from "react";
import "./App.css";
import { useScene, Create2DScene } from "./useScene";

function App() {
  const draw = (ctx: CanvasRenderingContext2D, timestamp: DOMHighResTimeStamp) => {
    console.log(timestamp);
    console.log(performance.now());
    ctx.fillStyle = "black";
    ctx.fillRect(100, 100, 100, 100);
  };

  const sceneRef = useRef<HTMLCanvasElement>(null);
  const scene = useScene(sceneRef, new Create2DScene(draw));

  return (
    <>
      <canvas ref={sceneRef} id="scene" width={window.outerWidth} height={window.outerHeight}></canvas>
    </>
  );
}

export default App;
