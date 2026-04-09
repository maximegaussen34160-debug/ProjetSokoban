import { Color } from "./Color.js";
import { Movable } from "./Movable.js";
import { Shape } from "./Shape.js";

export class Rock extends Movable{

    protected static FREE_COLOR : Color = Color.BROWN;
    protected static FALLEN_COLOR : Color = Color.GRAY;
    protected static SHAPE : Shape = Shape.SQUARE;

    protected isFree : boolean;

    constructor(x:number, y:number){
        super(x,y,Rock.FREE_COLOR,Rock.SHAPE);
        this.isFree = true;
    }

    public hasFallen():boolean{
        return !this.isFree;
    }

    public fall():void{
        this.isFree = false;
        this.color = Rock.FALLEN_COLOR;
    }

}