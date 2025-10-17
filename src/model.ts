class Vertex {
  x: number;
  y: number;
  z: number;
  radius = 3;
  circumferenceColor = "white";
  fillColor = "white";

  constructor(x: number, y: number, z: number) {
    this.x = x;
    this.y = y;
    this.z = z;
  }

  fmt() {
    return `Vertex(${this.x}, ${this.y}, ${this.z})`;
  }

  log() {
    console.log(this.fmt());
  }

  render(ctx: CanvasRenderingContext2D) {
    ctx.strokeStyle = this.circumferenceColor;
    ctx.fillStyle = this.fillColor;

    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fill();
  }
}

class Edge {
  start: Vertex;
  end: Vertex;
  color = "white";
  width = 1;

  constructor(startVert: Vertex, endVert: Vertex);
  constructor(startIndex: number, endIndex: number, vertices: Vertex[]);
  constructor(start: Vertex | number, end: Vertex | number, vertices?: Vertex[]) {
    if (start instanceof Vertex && end instanceof Vertex) {
      this.start = start;
      this.end = end;
    } else if (typeof start === "number" && typeof end === "number" && vertices) {
      this.start = vertices[start];
      this.end = vertices[end];
    } else {
      throw new Error("Invalid constructor arguments for Edge");
    }
  }

  fmt() {
    return `Edge(${this.start.fmt()}, ${this.end.fmt()})`;
  }

  log() {
    console.log(this.fmt());
  }

  render(ctx: CanvasRenderingContext2D) {
    ctx.strokeStyle = this.color;
    ctx.lineWidth = this.width;

    ctx.beginPath();
    ctx.moveTo(this.start.x, this.start.y);
    ctx.lineTo(this.end.x, this.end.y);
    ctx.stroke();
  }
}

const cubeVertices = [
  new Vertex(-1, -1, -1),
  new Vertex(1, -1, -1),
  new Vertex(1, 1, -1),
  new Vertex(-1, 1, -1),
  new Vertex(-1, -1, 1),
  new Vertex(1, -1, 1),
  new Vertex(1, 1, 1),
  new Vertex(-1, 1, 1),
];

const cubeEdges = [
  new Edge(0, 1, cubeVertices),
  new Edge(1, 2, cubeVertices),
  new Edge(2, 3, cubeVertices),
  new Edge(3, 0, cubeVertices),
  new Edge(4, 5, cubeVertices),
  new Edge(5, 6, cubeVertices),
  new Edge(6, 7, cubeVertices),
  new Edge(7, 4, cubeVertices),
  new Edge(0, 4, cubeVertices),
  new Edge(1, 5, cubeVertices),
  new Edge(2, 6, cubeVertices),
  new Edge(3, 7, cubeVertices),
];



export { Vertex, Edge, cubeVertices, cubeEdges };