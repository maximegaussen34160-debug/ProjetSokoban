import { Color } from "./Color.js";
import { Movable } from "./Movable.js";
import { Shape } from "./Shape.js";

export class Player extends Movable{

    protected static PLAYER_COLOR : Color = Color.GREEN;
    protected static PLAYER_SHAPE : Shape = Shape.CIRCLE;

    constructor(x:number, y:number){
        super(x,y,Player.PLAYER_COLOR,Player.PLAYER_SHAPE);
    }

}