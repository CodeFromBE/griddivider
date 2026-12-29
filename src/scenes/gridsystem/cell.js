export class Cell {

    constructor(x, y, size, row, col) {

        this.x = x;
        this.y = y;
        this.size = size;
        this.row = row;
        this.col = col;
        this.top = false
        this.right = false
        this.bottom = false
        this.left = false
        this.color = "#000"
    }

    draw(ctx) {

    
        if(this.top) {
            ctx.beginPath();
            ctx.strokeStyle = this.color;
            ctx.lineWidth = .5
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(this.x + this.size, this.y);
            ctx.stroke();
            ctx.closePath()
        }

        if(this.right) {
            ctx.beginPath();
            ctx.strokeStyle = this.color;
            ctx.lineWidth = .5
            ctx.moveTo(this.x + this.size, this.y);
            ctx.lineTo(this.x + this.size, this.y + this.size);
            ctx.stroke();
            ctx.closePath()
        }

        if(this.bottom) {
            ctx.beginPath();
            ctx.strokeStyle = this.color;
            ctx.lineWidth = .5
            ctx.moveTo(this.x + this.size, this.y + this.size);
            ctx.lineTo(this.x, this.y + this.size);
            ctx.stroke();
            ctx.closePath()
        }

        if(this.left) {
            ctx.beginPath();
            ctx.strokeStyle = "#87898b";
            ctx.lineWidth = .5
            ctx.moveTo(this.x, this.y + this.size);
            ctx.lineTo(this.x, this.y);
            ctx.stroke();
            ctx.closePath()
        }
    }

}
