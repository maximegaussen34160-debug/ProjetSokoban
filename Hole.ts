import { Color } from "./Color.js";
import { Point } from "./Point.js";
import { Shape } from "./Shape.js";

export class Hole extends Point{

    protected static EMPTY_COLOR : Color = Color.BLACK;
    protected static FILLED_COLOR : Color = Color.GRAY;

    protected isEmpty : boolean;

    constructor(x:number,y:number){
        super(x,y,Hole.EMPTY_COLOR,Shape.SQUARE);
        this.isEmpty = true;
    }

    public fill():void{
        this.isEmpty = false;
        this.color = Hole.FILLED_COLOR;
    }

    public isFilled():boolean{
        return !this.isEmpty;
    }

}