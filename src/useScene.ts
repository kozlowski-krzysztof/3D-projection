import { useEffect, useRef } from "react";

const useScene = (createScene: SceneDependency, callback: (canvas: HTMLCanvasElement) => void) => {
  const sceneRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = sceneRef.current;
    if (!canvas) {
      return;
    }

    callback(canvas);
    const contextRenderer = createScene.mount(canvas);
    let animationFrameId = 0;

    const render = (timestamp: DOMHighResTimeStamp) => {
      contextRenderer.render(timestamp)
      animationFrameId = requestAnimationFrame(render);
    };

    // first initial render call
    animationFrameId = requestAnimationFrame(render);

    return () => {
      contextRenderer.unmount();
      cancelAnimationFrame(animationFrameId);
    };
  }, [createScene, callback]);

  return sceneRef;
}

interface ContextRenderer {
  render: (timestamp: DOMHighResTimeStamp) => void;
  unmount: () => void;
}


interface SceneDependency {
  mount: (canvas: HTMLCanvasElement) => ContextRenderer;
}


class Create2DScene implements SceneDependency {
  draw: (ctx: CanvasRenderingContext2D, timestamp: DOMHighResTimeStamp) => void;

  constructor(draw: (ctx: CanvasRenderingContext2D, timestamp: DOMHighResTimeStamp) => void) {
    this.draw = draw;
  }

  mount(canvas: HTMLCanvasElement): ContextRenderer {
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new TypeError("CanvasRenderingContext2D is null");

    class Scene2D implements ContextRenderer {
      draw: (ctx: CanvasRenderingContext2D, timestamp: DOMHighResTimeStamp) => void;
      ctx: CanvasRenderingContext2D;

      constructor(draw: (ctx: CanvasRenderingContext2D, timestamp: DOMHighResTimeStamp) => void, ctx: CanvasRenderingContext2D) {
        this.draw = draw;
        this.ctx = ctx;
      }

      render(timestamp: DOMHighResTimeStamp) {
        this.draw(this.ctx, timestamp);
      }
      unmount() {
        this.ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    return new Scene2D(this.draw, ctx);
  }
}

class CreateWebGL1Scene implements SceneDependency {
  draw: (ctx: WebGLRenderingContext, timestamp: DOMHighResTimeStamp) => void;

  constructor(draw: (ctx: WebGLRenderingContext, timestamp: DOMHighResTimeStamp) => void) {
    this.draw = draw;
  }

  mount(canvas: HTMLCanvasElement): ContextRenderer {
    const ctx = canvas.getContext("webgl");
    if (!ctx) throw new TypeError("WebGLRenderingContext is null");

    class WebGL1Scene implements ContextRenderer {
      draw: (ctx: WebGLRenderingContext, timestamp: DOMHighResTimeStamp) => void;
      ctx: WebGLRenderingContext;

      constructor(draw: (ctx: WebGLRenderingContext, timestamp: DOMHighResTimeStamp) => void, ctx: WebGLRenderingContext) {
        this.draw = draw;
        this.ctx = ctx;
      }

      render(timestamp: DOMHighResTimeStamp) {
        this.draw(this.ctx, timestamp);
      }
      unmount() {
        // TODO: Impl
      }
    };

    return new WebGL1Scene(this.draw, ctx);
  }
}

class CreateWebGL2Scene implements SceneDependency {
  draw: (ctx: WebGL2RenderingContext, timestamp: DOMHighResTimeStamp) => void;

  constructor(draw: (ctx: WebGL2RenderingContext, timestamp: DOMHighResTimeStamp) => void) {
    this.draw = draw;
  }

  mount(canvas: HTMLCanvasElement): ContextRenderer {
    const ctx = canvas.getContext("webgl2");
    if (!ctx) throw new TypeError("WebGL2RenderingContext is null");

    class WebGL2Scene implements ContextRenderer {
      draw: (ctx: WebGL2RenderingContext, timestamp: DOMHighResTimeStamp) => void;
      ctx: WebGL2RenderingContext;

      constructor(draw: (ctx: WebGL2RenderingContext, timestamp: DOMHighResTimeStamp) => void, ctx: WebGL2RenderingContext) {
        this.draw = draw;
        this.ctx = ctx;
      }

      render(timestamp: DOMHighResTimeStamp) {
        this.draw(this.ctx, timestamp);
      }
      unmount() {
        // TODO: Impl
      }
    };

    return new WebGL2Scene(this.draw, ctx);
  }
}


class CreateWebGPUScene implements SceneDependency {
  draw: (ctx: GPUCanvasContext, timestamp: DOMHighResTimeStamp) => void;

  constructor(draw: (ctx: GPUCanvasContext, timestamp: DOMHighResTimeStamp) => void) {
    this.draw = draw;
  }

  mount(canvas: HTMLCanvasElement): ContextRenderer {
    const ctx = canvas.getContext("webgpu");
    if (!ctx) throw new TypeError("GPUCanvasContext is null");

    class WebGPUScene implements ContextRenderer {
      draw: (ctx: GPUCanvasContext, timestamp: DOMHighResTimeStamp) => void;
      ctx: GPUCanvasContext;

      constructor(draw: (ctx: GPUCanvasContext, timestamp: DOMHighResTimeStamp) => void, ctx: GPUCanvasContext) {
        this.draw = draw;
        this.ctx = ctx;
      }

      render(timestamp: DOMHighResTimeStamp) {
        this.draw(this.ctx, timestamp);
      }
      unmount() {
        // TODO: Impl
      }
    };

    return new WebGPUScene(this.draw, ctx);
  }
}

class CreateBitmapScene implements SceneDependency {
  draw: (ctx: ImageBitmapRenderingContext, timestamp: DOMHighResTimeStamp) => void;

  constructor(draw: (ctx: ImageBitmapRenderingContext, timestamp: DOMHighResTimeStamp) => void) {
    this.draw = draw;
  }

  mount(canvas: HTMLCanvasElement): ContextRenderer {
    const ctx = canvas.getContext("bitmaprenderer");
    if (!ctx) throw new TypeError("ImageBitmapRenderingContext is null");

    class BitmapScene implements ContextRenderer {
      draw: (ctx: ImageBitmapRenderingContext, timestamp: DOMHighResTimeStamp) => void;
      ctx: ImageBitmapRenderingContext;

      constructor(draw: (ctx: ImageBitmapRenderingContext, timestamp: DOMHighResTimeStamp) => void, ctx: ImageBitmapRenderingContext) {
        this.draw = draw;
        this.ctx = ctx;
      }

      render(timestamp: DOMHighResTimeStamp) {
        this.draw(this.ctx, timestamp);
      }
      unmount() {
        // TODO: Impl
      }
    };

    return new BitmapScene(this.draw, ctx);
  }
}


export { Create2DScene, CreateWebGL1Scene, CreateWebGL2Scene, CreateWebGPUScene, CreateBitmapScene, useScene }