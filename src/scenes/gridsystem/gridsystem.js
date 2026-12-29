import { Grid } from "./grid.js";
import { RecursiveMaze } from "../resursive maze/recursivemaze.js";

export class GridSystem {

    constructor(rows , cols, size) { 

        this.grid = new Grid(rows, cols, size);
        this.recursiveMaze = new RecursiveMaze(this.grid);  
    }

    update(){

       this.recursiveMaze.update();
    }

    draw(ctx) {

        this.grid.draw(ctx);
    }   
}