import { Color } from "./Color.js";
import { Direction } from "./Direction.js";
import { Hole } from "./Hole.js";
import { Point } from "./Point.js";
import { Rock } from "./Rock.js";
import { Shape } from "./Shape.js";

export abstract class Movable extends Point{

    protected isLocked : boolean;
    protected prevX : number;
    protected prevY : number;

    constructor(x:number,y:number,color:Color,shape:Shape){
        super(x,y,color,shape);
        this.prevX = x;
        this.prevY = y;
        this.isLocked = false;
    }

    public move(dir:Direction):void{
        this.prevX = this.x;
        this.prevY = this.y;

        this.x = this.x + Number(dir == Direction.RIGHT) - Number(dir == Direction.LEFT);
        this.y = this.y + Number(dir == Direction.DOWN) - Number(dir == Direction.UP);

    }

    public revertMove():void{
        this.x = this.prevX;
        this.y = this.prevY;
    }

    public touchWalls(width:number,height:number):boolean{
        return this.x < 0 || this.x >= width || this.y < 0 || this.y >= height; 
    }
    
    public override isObstacle(point: Point): boolean {

        if(point instanceof Hole && !point.isFilled()) return true;

        if(point instanceof Rock && !point.hasFallen()) return true;

        return false;
        
    }

}