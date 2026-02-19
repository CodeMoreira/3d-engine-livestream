export default class CanvasDraw {
  protected canvas: HTMLCanvasElement;
  protected ctx: CanvasRenderingContext2D;
  
  constructor(parent: Element) {
    const canvasElement = document.createElement('canvas')
    this.canvas = canvasElement
    canvasElement.width = parent.clientWidth
    canvasElement.height = parent.clientHeight

    parent.appendChild(canvasElement)

    const ctx = canvasElement.getContext('2d')!
    this.ctx = ctx
  }

  protected clearScene() {
    this.ctx.fillStyle = "black";
    this.ctx.fillRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height)
  }

  protected drawPoint(x: number, y: number, size: number, color: string) {
    this.ctx.fillStyle = color;
    this.ctx.beginPath();
    this.ctx.arc(x, y, size, 0, 2 * Math.PI);
    this.ctx.fill();
  }
}
