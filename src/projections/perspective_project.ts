import { Vertex, Edge } from "../model";
import type { Projector } from "./project";

class PerspectiveProject implements Projector {
  canvas: HTMLCanvasElement;
  iMat = new Matrix3x3([
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ]);
  alpha = Math.PI / 4;
  beta = Math.PI / 4;
  gamma = Math.PI / 4;
  camX = 0;
  camY = 0;
  camZ = -200;
  perspective = 400;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
  }

  project(v: Vertex) {
    const rotMatX = new Matrix3x3([
      [1, 0, 0],
      [0, Math.cos(this.alpha), -Math.sin(this.alpha)],
      [0, Math.sin(this.alpha), Math.cos(this.alpha)],
    ])

    const rotMatY = new Matrix3x3([
      [Math.cos(this.beta), 0, Math.sin(this.beta)],
      [0, 1, 0],
      [-Math.sin(this.beta), 0, Math.cos(this.beta)],
    ])

    const rotMatZ = new Matrix3x3([
      [Math.cos(this.gamma), -Math.sin(this.gamma), 0],
      [Math.sin(this.gamma), Math.cos(this.gamma), 0],
      [0, 0, 1],
    ])

    const scale = this.iMat.scale(50);
    const rotX = scale.mul3x3(rotMatX);
    const rotY = rotX.mul3x3(rotMatY);
    const rotZ = rotY.mul3x3(rotMatZ);
    return rotZ.mul3x1(v);
  }

  normalize(v: Vertex) {
    return new Vertex(v.x + this.canvas.width / 2, v.y + this.canvas.height / 2, v.z);
  }

  render(ctx: CanvasRenderingContext2D, _: DOMHighResTimeStamp, cubeVertices: Vertex[], cubeEdges: Edge[]) {
    this.alpha += 0.01;
    this.beta += 0.01;
    this.gamma += 0.01;

    for (const vertex of cubeVertices) {
      const projected = this.project(vertex);
      const normalized = this.normalize(projected);
      normalized.render(ctx);
    }

    for (const edge of cubeEdges) {
      const startProj = this.project(edge.start);
      const startNorm = this.normalize(startProj);
      const endProj = this.project(edge.end);
      const endNorm = this.normalize(endProj);

      const projectedEdge = new Edge(startNorm, endNorm);
      projectedEdge.render(ctx);
      projectedEdge.log();
    }
  }
}

class Matrix3x3 {
  data: number[][]
  constructor(data: number[][]) {
    this.data = data;
    if (data.length !== 3 || data.some(row => row.length !== 3)) {
      throw new Error("Matrix must be 3x3");
    }
  }

  scale(point: number): Matrix3x3 {
    return new Matrix3x3([
      [this.data[0][0] * point, this.data[0][1] * point, this.data[0][2] * point],
      [this.data[1][0] * point, this.data[1][1] * point, this.data[1][2] * point],
      [this.data[2][0] * point, this.data[2][1] * point, this.data[2][2] * point],
    ]);
  }

  mul3x1(vertex: Vertex): Vertex {
    const x = vertex.x;
    const y = vertex.y;
    const z = vertex.z;

    return new Vertex(
      this.data[0][0] * x + this.data[0][1] * y + this.data[0][2] * z,
      this.data[1][0] * x + this.data[1][1] * y + this.data[1][2] * z,
      this.data[2][0] * x + this.data[2][1] * y + this.data[2][2] * z,
    );
  }

  mul3x3(matrix: Matrix3x3): Matrix3x3 {
    return new Matrix3x3([
      [
        this.data[0][0] * matrix.data[0][0] + this.data[0][1] * matrix.data[1][0] + this.data[0][2] * matrix.data[2][0],
        this.data[0][0] * matrix.data[0][1] + this.data[0][1] * matrix.data[1][1] + this.data[0][2] * matrix.data[2][1],
        this.data[0][0] * matrix.data[0][2] + this.data[0][1] * matrix.data[1][2] + this.data[0][2] * matrix.data[2][2],
      ],
      [
        this.data[1][0] * matrix.data[0][0] + this.data[1][1] * matrix.data[1][0] + this.data[1][2] * matrix.data[2][0],
        this.data[1][0] * matrix.data[0][1] + this.data[1][1] * matrix.data[1][1] + this.data[1][2] * matrix.data[2][1],
        this.data[1][0] * matrix.data[0][2] + this.data[1][1] * matrix.data[1][2] + this.data[1][2] * matrix.data[2][2],
      ],
      [
        this.data[2][0] * matrix.data[0][0] + this.data[2][1] * matrix.data[1][0] + this.data[2][2] * matrix.data[2][0],
        this.data[2][0] * matrix.data[0][1] + this.data[2][1] * matrix.data[1][1] + this.data[2][2] * matrix.data[2][1],
        this.data[2][0] * matrix.data[0][2] + this.data[2][1] * matrix.data[1][2] + this.data[2][2] * matrix.data[2][2],
      ],
    ]);
  }
}


export default PerspectiveProject;
