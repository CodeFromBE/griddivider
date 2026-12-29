export class RecursiveMaze {

    constructor(grid) {

        this.grid = grid
        this.steps = []
        this.createEmptyGrid()
        this.divide(0, this.grid.rows, 0, this.grid.cols)
    }

    createEmptyGrid() {

        for (let i = 0; i < this.grid.rows; i++) {
            for (let j = 0; j < this.grid.cols; j++) {
                if (i === 0) this.grid.cells[i][j].top = true;
                if (j === this.grid.cols - 1) this.grid.cells[i][j].right = true;
                if (i === this.grid.rows - 1) this.grid.cells[i][j].bottom = true;
                if (j === 0) this.grid.cells[i][j].left = true;
            }
        }
    }

    createHorizontalWall(startrow, endrow, startcol, endcol) {

        let row = Math.floor(Math.random() * (endrow - startrow - 1)) + startrow + 1
        let gap = Math.floor(Math.random() * (endcol - startcol)) + startcol;

        for (let i = startcol; i < endcol; i++) {

            if (i !== gap) {

                this.steps.push({ row: row, col: i, wall: "top" })

            }

        }

        return row;
    }

    createVerticalWall(startcol, endcol, startrow, endrow) {

        let col = Math.floor(Math.random() * (endcol - startcol - 1)) + startcol + 1;
        let gap = Math.floor(Math.random() * (endrow - startrow)) + startrow;

        for (let i = startrow; i < endrow; i++) {

            if (i !== gap) {

                this.steps.push({ row: i, col: col, wall: "left" })
            }

        }

        return col;
    }

    divide(startrow, endrow, startcol, endcol) {

        if (endrow - startrow < 2 || endcol - startcol < 2) {
            return;
        }

        let horizontal = Math.random() > 0.5;

        if(endrow - startrow > endcol - startcol) {
            horizontal = true;
        } else if (endcol - startcol > endrow - startrow) {
            horizontal = false;
        }

        if (horizontal) {

            let row = this.createHorizontalWall(startrow, endrow, startcol, endcol);

            this.divide(startrow, row, startcol, endcol);
            this.divide(row, endrow, startcol, endcol);

        } else {

            let col = this.createVerticalWall(startcol, endcol, startrow, endrow);

            if (col === undefined) return;

            this.divide(startrow, endrow, startcol, col);
            this.divide(startrow, endrow, col, endcol);
        }
    }

    update() {

        if (this.steps.length > 0) {

            let step = this.steps.shift();
            let cell = this.grid.cells[step.row][step.col];

            if (step.wall === "top") {
                cell.top = true;
            } else if (step.wall === "left") {
                cell.left = true;
            }
        }
    }
}