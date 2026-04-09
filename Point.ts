import { Color } from "./Color.js";
import { Shape } from "./Shape.js";

export class Point{

    protected x : number;
    protected y : number;
    protected color : Color;
    protected shape : Shape;

    constructor(x:number, y:number, color : Color = Color.BLACK, shape : Shape = Shape.SQUARE){
        this.x = x;
        this.y = y;
        this.color = color;
        this.shape = shape;
    }

    public getX():number{
        return this.x;
    }

    public getY():number{
        return this.y;
    }

    public getColor():Color{
        return this.color;
    }

    public getShape():Shape{
        return this.shape;
    }

    public isObstacle(point : Point) : boolean{
        return true;
    }

    public touch(otherPoint : Point) : boolean{
        if(otherPoint != this && this.x == otherPoint.getX() && this.y == otherPoint.getY() && this.isObstacle(otherPoint)){
            return true;
        }
        return false;
    }

    public touchPoints(otherPoints : Point[]):Point|null{
        for(const point of otherPoints){
            if(this.touch(point)) return point;
        }
        return null;
    }
}