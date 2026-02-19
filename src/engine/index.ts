import CanvasDraw from "./canvas-draw";

type Vector3d = [number, number, number]
type Object3d = Vector3d[]

export class Engine3D extends CanvasDraw {
    private objects: Record<string, Object3d> = {}
    private isRunning: boolean = false;

    constructor(parent: Element) {
        super(parent);
    }

    addObject(name: string, vertices: Object3d) {
        this.objects[name] = vertices;
    }

    private screenToWorld(x: number, y: number) {
        const worldX = ((x + 1) / 2) * this.canvas.width
        const worldY = (1 - (y + 1) / 2) * this.canvas.height
        return [worldX, worldY]
    }

    // TODO: INTERPOLAÇÃO 

    private render() {
        this.clearScene();

        for (const obj in this.objects) {
            const vertices = this.objects[obj]
            for (const vertice of vertices) {
                const [x, y, z]  = vertice
                const [screenX, screenY] = this.screenToWorld(x/z, y/z)
                this.drawPoint(screenX, screenY, 5, "red")
            }
        }
    }

    private loop() {
        if (!this.isRunning) {
            return;
        }

        // atualizar as coisas
        // renderizar as coisas
        this.render()

        requestAnimationFrame(() =>  this.loop())
    }

    start() {
        this.isRunning = true;
        this.loop();
    }

    stop() {
        this.isRunning = false;
    }
}
