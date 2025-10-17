import { Vertex, Edge } from "./model";

function project(v: Vertex) {
  const rotMatX = new Matrix3x3([
    [1, 0, 0],
    [0, Math.cos(alpha), -Math.sin(alpha)],
    [0, Math.sin(alpha), Math.cos(alpha)],
  ])

  const rotMatY = new Matrix3x3([
    [Math.cos(beta), 0, Math.sin(beta)],
    [0, 1, 0],
    [-Math.sin(beta), 0, Math.cos(beta)],
  ])

  const rotMatZ = new Matrix3x3([
    [Math.cos(gamma), -Math.sin(gamma), 0],
    [Math.sin(gamma), Math.cos(gamma), 0],
    [0, 0, 1],
  ])

  const scale = iMat;
  const rotX = mul3x3_3x3(rotMatX, scale);
  const rotY = mul3x3_3x3(rotMatY, rotX);
  const rotZ = mul3x3_3x3(rotMatZ, rotY);
  console.log(rotX.data[1])
  return mul3x3_3x1(rotZ, v);
}

function normalize(v: Vertex) {
  const length = 300;
  return new Vertex(v.x + length, v.y + length, v.z + length);
}

function spaceOut(v: Vertex) {
  const scale = 20;
  return new Vertex(v.x * scale, v.y * scale, v.z * scale);
}

class Matrix3x3 {
  data: number[][]
  constructor(data: number[][]) {
    this.data = data;
    if (data.length !== 3 || data.some(row => row.length !== 3)) {
      throw new Error("Matrix must be 3x3");
    }
  }
}

let alpha = Math.PI / 4;
let beta = Math.PI / 4;
let gamma = Math.PI / 4;

const iMat = new Matrix3x3([
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
]);


function mul3x3_3x1(matrix: Matrix3x3, vertex: Vertex): Vertex {
  const x = vertex.x;
  const y = vertex.y;
  const z = vertex.z;

  return new Vertex(
    matrix.data[0][0] * x + matrix.data[0][1] * y + matrix.data[0][2] * z,
    matrix.data[1][0] * x + matrix.data[1][1] * y + matrix.data[1][2] * z,
    matrix.data[2][0] * x + matrix.data[2][1] * y + matrix.data[2][2] * z,
  );
}

function mul3x3_3x3(matrix1: Matrix3x3, matrix2: Matrix3x3): Matrix3x3 {
  // const result = Array(3).fill(0).map(() => Array(3).fill(0));
  // for (let i = 0; i < 3; i++) {
  //   for (let j = 0; j < 3; j++) {
  //     for (let k = 0; k < 3; k++) {
  //       result[i][j] += matrix1.data[i][k] * matrix2.data[k][j];
  //     }
  //   }
  // }

  return new Matrix3x3([
    [
      matrix1.data[0][0] * matrix2.data[0][0] + matrix1.data[0][1] * matrix2.data[1][0] + matrix1.data[0][2] * matrix2.data[2][0],
      matrix1.data[0][0] * matrix2.data[0][1] + matrix1.data[0][1] * matrix2.data[1][1] + matrix1.data[0][2] * matrix2.data[2][1],
      matrix1.data[0][0] * matrix2.data[0][2] + matrix1.data[0][1] * matrix2.data[1][2] + matrix1.data[0][2] * matrix2.data[2][2],
    ],
    [
      matrix1.data[1][0] * matrix2.data[0][0] + matrix1.data[1][1] * matrix2.data[1][0] + matrix1.data[1][2] * matrix2.data[2][0],
      matrix1.data[1][0] * matrix2.data[0][1] + matrix1.data[1][1] * matrix2.data[1][1] + matrix1.data[1][2] * matrix2.data[2][1],
      matrix1.data[1][0] * matrix2.data[0][2] + matrix1.data[1][1] * matrix2.data[1][2] + matrix1.data[1][2] * matrix2.data[2][2],
    ],
    [
      matrix1.data[2][0] * matrix2.data[0][0] + matrix1.data[2][1] * matrix2.data[1][0] + matrix1.data[2][2] * matrix2.data[2][0],
      matrix1.data[2][0] * matrix2.data[0][1] + matrix1.data[2][1] * matrix2.data[1][1] + matrix1.data[2][2] * matrix2.data[2][1],
      matrix1.data[2][0] * matrix2.data[0][2] + matrix1.data[2][1] * matrix2.data[1][2] + matrix1.data[2][2] * matrix2.data[2][2],
    ],
  ]);
}

function model_render(ctx: CanvasRenderingContext2D, cubeVertices: Vertex[], cubeEdges: Edge[]) {
  alpha += 0.01;
  beta += 0.01;
  gamma += 0.01;

  for (const vertex of cubeVertices) {
    const space = spaceOut(vertex);
    const normalized = normalize(space);
    const projected = project(normalized);
    projected.render(ctx);
    //projected.log();
  }

  for (const edge of cubeEdges) {
    const startSpace = spaceOut(edge.start);
    const startNorm = normalize(startSpace);
    const startProj = project(startNorm);

    const endSpace = spaceOut(edge.end);
    const endNorm = normalize(endSpace);
    const endProj = project(endNorm);

    const projectedEdge = new Edge(startProj, endProj);
    projectedEdge.render(ctx);
    //projectedEdge.log();
  }
}

export default model_render;
