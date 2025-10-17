import "./App.css";
import oblique_render from "./oblique_project";
import { useScene, Create2DScene } from "./useScene";
import { cubeVertices, cubeEdges } from "./model";
import cavalier_render from "./cavalier_projection";
import cabinet_render from "./cabinet_projection";
import axonometric_render from "./axonometric_projection";
import transformation_render from "./model_project";

const projectionMatrix = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];

const rotZMat = (angle: number) => [
  [Math.cos(angle), -Math.sin(angle), 0],
  [Math.sin(angle), Math.cos(angle), 0],
  [0, 0, 1],
];

const rotXMat = (angle: number) => [
  [1, 0, 0],
  [0, Math.cos(angle), -Math.sin(angle)],
  [0, Math.sin(angle), Math.cos(angle)],
];

const rotYMat = (angle: number) => [
  [Math.cos(angle), 0, Math.sin(angle)],
  [0, 1, 0],
  [-Math.sin(angle), 0, Math.cos(angle)],
];

function multMat(matrix, vertex) {
  const x = vertex.x;
  const y = vertex.y;
  const z = vertex.z;

  return {
    x: matrix[0][0] * x + matrix[0][1] * y + matrix[0][2] * z,
    y: matrix[1][0] * x + matrix[1][1] * y + matrix[1][2] * z,
    z: matrix[2][0] * x + matrix[2][1] * y + matrix[2][2] * z,
  };
}

function multiplyMat4Vec4(m, v) {
  const [x, y, z, w] = v;
  return [
    m[0] * x + m[4] * y + m[8] * z + m[12] * w,
    m[1] * x + m[5] * y + m[9] * z + m[13] * w,
    m[2] * x + m[6] * y + m[10] * z + m[14] * w,
    m[3] * x + m[7] * y + m[11] * z + m[15] * w,
  ];
}

function perspective(fov, aspect, near, far) {
  const f = 1 / Math.tan(fov / 2);
  return [
    f / aspect,
    0,
    0,
    0,
    0,
    f,
    0,
    0,
    0,
    0,
    (far + near) / (near - far),
    (2 * far * near) / (near - far),
    0,
    0,
    -1,
    0,
  ];
}

function translationMatrix(tx, ty, tz) {
  return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, tx, ty, tz, 1];
}

const model = translationMatrix(0, 0, 0); // or add rotation
const view = translationMatrix(0, 0, -5); // camera 5 units back
const proj = perspective(Math.PI / 4, window.outerWidth / window.outerHeight, 0.1, 100);

// Compose MVP: proj * view * model
function multiplyMat4(a, b) {
  const out = new Array(16).fill(0);
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      for (let k = 0; k < 4; k++) {
        out[i + j * 4] += a[i + k * 4] * b[k + j * 4];
      }
    }
  }
  return out;
}

const mvp = multiplyMat4(proj, multiplyMat4(view, model));

function projectVertex(v) {
  const [x, y, z, w] = multiplyMat4Vec4(mvp, [...v, 1]);
  return [
    ((x / w + 1) * window.outerWidth) / 2, // convert NDC [-1,1] -> screen
    ((1 - y / w) * window.outerHeight) / 2,
  ]; // flip Y for canvas
}

function App() {
  const end_y = 400;
  const end_x = 600;
  const start_y = 100;
  const start_x = 100;

  const draw = (ctx: CanvasRenderingContext2D, timestamp: DOMHighResTimeStamp) => {
    // console.log(timestamp);
    // console.log(performance.now());

    ctx.clearRect(0, 0, window.outerWidth, window.outerHeight);

    // for (let index = 0; index < 10; index++) {
    //   const vertex = new Vertex(50 * index, 100 * index, 0);
    //   vertex.render(ctx);
    // }

    //oblique_render(ctx, cubeVertices, cubeEdges);
    //cavalier_render(ctx, cubeVertices, cubeEdges);
    //cabinet_render(ctx, cubeVertices, cubeEdges);
    //axonometric_render(ctx, cubeVertices, cubeEdges);
    transformation_render(ctx, cubeVertices, cubeEdges);
  };

  const scene = useScene(new Create2DScene(draw));

  return (
    <>
      <canvas ref={scene} id="scene" width={window.outerWidth} height={window.outerHeight}></canvas>
    </>
  );
}

export default App;
