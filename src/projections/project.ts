import { Vertex, Edge } from "../model";

interface Projector {
  render(ctx: CanvasRenderingContext2D, timestamp: DOMHighResTimeStamp, cubeVertices: Vertex[], cubeEdges: Edge[]): void;
}

export { type Projector };