import { Vertex, Edge } from "../model";
import type { Projector } from "./project";

class CabinetProject implements Projector {
  cabinetProject(v: Vertex) {
    const theta = 1 / 2 * Math.PI / 4; // change this to project differently
    const alpha = 1 / 2 * Math.cos(theta);
    const beta = Math.sin(theta);
    return new Vertex(v.x + alpha * v.z, v.y + beta * v.z, v.z);
  }

  normalize(v: Vertex) {
    const length = 100;
    return new Vertex(v.x + length, v.y + length, v.z + length);
  }

  spaceOut(v: Vertex) {
    const scale = 20;
    return new Vertex(v.x * scale, v.y * scale, v.z * scale);
  }

  render(ctx: CanvasRenderingContext2D, _: DOMHighResTimeStamp, cubeVertices: Vertex[], cubeEdges: Edge[]) {
    for (const vertex of cubeVertices) {
      const space = this.spaceOut(vertex);
      const normalized = this.normalize(space);
      const projected = this.cabinetProject(normalized);
      projected.render(ctx);
      //projected.log();
    }

    for (const edge of cubeEdges) {
      const startSpace = this.spaceOut(edge.start);
      const startNorm = this.normalize(startSpace);
      const startProj = this.cabinetProject(startNorm);

      const endSpace = this.spaceOut(edge.end);
      const endNorm = this.normalize(endSpace);
      const endProj = this.cabinetProject(endNorm);

      const projectedEdge = new Edge(startProj, endProj);
      projectedEdge.render(ctx);
      //projectedEdge.log();
    }
  }
}



export default CabinetProject;
