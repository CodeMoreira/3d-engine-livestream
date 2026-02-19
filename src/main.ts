import './style.css'
import { Engine3D } from "./engine"

function main() {
    const body = document.querySelector('body')!

    const Engine = new Engine3D(body)

    const cubeVertices: [number, number, number][] = [
        // frente
        // x    y    z
        [-0.2, -0.2, 1],
        [0.2, -0.2, 1],
        [0.2, 0.2, 1],
        [-0.2, 0.2, 1],

        // tras
        [-0.2, -0.2, 1.5],
        [0.2, -0.2, 1.5],
        [0.2, 0.2, 1.5],
        [-0.2, 0.2, 1.5],
    ]

    Engine.addObject("cube", cubeVertices)

    Engine.start()
}

main()
