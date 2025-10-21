import "./App.css";
import { useScene, Create2DScene } from "./useScene";
import { cubeVertices, cubeEdges } from "./model";
import PerspectiveProject from "./projections/perspective_project";

function App() {
  let projector;
  const draw = (ctx: CanvasRenderingContext2D, timestamp: DOMHighResTimeStamp) => {
    ctx.clearRect(0, 0, window.outerWidth, window.outerHeight);
    projector!.render(ctx, timestamp, cubeVertices, cubeEdges);
  };
  const scene = useScene(new Create2DScene(draw), (canvas) => (projector = new PerspectiveProject(canvas)));

  return (
    <>
      <canvas ref={scene} id="scene" width={800} height={400} style={{ border: "1px solid red" }}></canvas>
    </>
  );
}

export default App;
