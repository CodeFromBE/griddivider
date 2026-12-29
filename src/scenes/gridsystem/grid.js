import { Cell } from "./cell.js";

export class Grid {

    constructor(rows, cols , size) {

        this.rows = rows;
        this.cols = cols;
        this.size = size;
        this.cells = [];
        this.create();
    }

    create() {

        for (let i = 0; i < this.rows; i++) {
            this.cells[i] = [];
            for (let j = 0; j < this.cols; j++) {
                let x = j * this.size
                let y = i * this.size
                let cell = new Cell(x, y, this.size, i, j);
                this.cells[i][j] = cell;
            }
        }
    }

    draw(ctx) {
        
        for (let i = 0; i < this.rows; i++) {
            for (let j = 0; j < this.cols; j++) {
                this.cells[i][j].draw(ctx);
            }
        }
    }

    isValidCell(row, col) {

        if(this.cells[row] === undefined || this.cells[row][col] === undefined){
            return false;
        }
        return true;
    }
}