import { keyboardController } from "./keyboardcontroller.js";
import { Pointer } from "./pointer.js";
import { Renderer } from "./renderer.js";
import { GridSystem } from "./scenes/gridsystem/gridsystem.js";

export class Scene {

    constructor(canvas) {

        this.canvas = canvas
        this.ctx = this.canvas.getContext("2d")
        this.pointer = new Pointer(canvas)
        this.keyboardcontroller = new keyboardController()
        this.resize()
        window.addEventListener("resize", () => this.resize())
        this.gridsystem = new GridSystem(15, 15, 20)
        this.renderer = new Renderer(canvas, this)


    }

    resize() {

        this.dpr = window.devicePixelRatio || 1
        this.canvas.width = window.innerWidth * this.dpr
        this.canvas.height = window.innerHeight * this.dpr
        this.canvas.style.width = window.innerWidth + "px"
        this.canvas.style.height = window.innerHeight + "px"
        this.ctx.scale(this.dpr, this.dpr)
        this.gridsystem = new GridSystem(35, 35, 20)

    }

    update() {

        if (this.keyboardcontroller.spacebarPressed) {
            
            this.gridsystem = new GridSystem(35, 35, 20)
        }

        this.gridsystem.update()
    }

    draw(ctx) {

        this.gridsystem.draw(ctx);
    }
}
