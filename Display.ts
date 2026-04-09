import Drawer from "./Drawer.js";
import { Game } from "./Game.js";
import { Point } from "./Point.js";
import { Rock } from "./Rock.js";
import { Shape } from "./Shape.js";


export class Display{
    private drawer : Drawer;
  
    constructor(width:number, height:number, scale:number = 10) {
        this.drawer = new Drawer(width,height,scale)
    }
  
    public refreshScore(level:number){
        let score : HTMLElement|null = document.getElementById("score");
        if(score!=null) score.innerHTML = String(level);
    }

    protected drawObject(point:Point):void{
        switch(point.getShape()){
            case Shape.CIRCLE :
                this.drawer.drawCircle(point.getX(),point.getY(),point.getColor());
                break;
            case Shape.SQUARE:
                this.drawer.drawRectangle(point.getX(),point.getY(),point.getColor());
        }
    }
  
    public draw(game:Game):void {
        const objects : Point[] = game.getAllPoints();

        this.refreshScore(game.getScore());
        this.drawer.clear();

        for(const obj of objects){

            if(obj instanceof Rock && obj.hasFallen()) continue;

            this.drawObject(obj);
        }
    }        
}