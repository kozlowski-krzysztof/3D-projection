import "./App.css";
import { useScene, Create2DScene } from "./useScene";

function App() {
  const draw = (ctx: CanvasRenderingContext2D, timestamp: DOMHighResTimeStamp) => {
    console.log(timestamp);
    console.log(performance.now());
    ctx.fillStyle = "black";
    ctx.fillRect(100, 100, 100, 100);
  };

  const scene = useScene(new Create2DScene(draw));

  return (
    <>
      <canvas ref={scene} id="scene" width={window.outerWidth} height={window.outerHeight}></canvas>
    </>
  );
}

export default App;
