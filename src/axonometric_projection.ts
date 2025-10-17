import { Vertex, Edge } from "./model";

function obliqueProject(v: Vertex) {
  const theta = 1 / 2 * Math.PI / 4; // change this to project differently
  const alpha = Math.cos(theta);
  const beta = Math.sin(theta);
  return new Vertex(alpha * v.x + alpha * v.z, v.y + beta * v.z - beta * v.x, v.z);
}

function normalize(v: Vertex) {
  const length = 100;
  return new Vertex(v.x + length, v.y + length, v.z + length);
}

function spaceOut(v: Vertex) {
  const scale = 20;
  return new Vertex(v.x * scale, v.y * scale, v.z * scale);
}

function axonometric_render(ctx: CanvasRenderingContext2D, cubeVertices: Vertex[], cubeEdges: Edge[]) {
  for (const vertex of cubeVertices) {
    const space = spaceOut(vertex);
    const normalized = normalize(space);
    const projected = obliqueProject(normalized);
    projected.render(ctx);
    //projected.log();
  }

  for (const edge of cubeEdges) {
    const startSpace = spaceOut(edge.start);
    const startNorm = normalize(startSpace);
    const startProj = obliqueProject(startNorm);

    const endSpace = spaceOut(edge.end);
    const endNorm = normalize(endSpace);
    const endProj = obliqueProject(endNorm);

    const projectedEdge = new Edge(startProj, endProj);
    projectedEdge.render(ctx);
    //projectedEdge.log();
  }
}

export default axonometric_render;
