export class keyboardController{

    constructor(){

        this.log = []
        this.spacebarPressed = false

        document.addEventListener("keydown" , (e) => {

            if (e.key === " ") {
                this.spacebarPressed = true
            }

            this.log.push(e.key)
            console.clear()
            console.log(this.log)
        })

        document.addEventListener("keyup" , (e) => {

            if (e.key === " ") {
                this.spacebarPressed = false
            }

        })
    }
}