import { Direction } from "./Direction.js";
import { Display } from "./Display.js";
import { Hole } from "./Hole.js";
import { Movable } from "./Movable.js";
import { Player } from "./Player.js";
import { Point } from "./Point.js";
import { Rock } from "./Rock.js";

export class Game{
    private width:number;
    private height:number;
    private display : Display;

    protected player : Player;
    protected holes : Hole[];
    protected rocks : Rock[];
    protected level : number;
    
    constructor(width:number, height:number, scale:number) {
        this.width = width;
        this.height = height;
        this.display = new Display(width,height,scale);

        this.player = new Player(Math.round(width/2),Math.round(height/2));
        this.holes = [];
        this.rocks = [];
        this.level = 1;

        
    }
    
    public run():void{
        this.setupLevel();
        this.setupInputs();
    }

    protected setupInputs():void{
        document.addEventListener('keydown', event => {
            switch(event.key){
                case "ArrowUp" :
                    this.moveObject(this.player,Direction.UP);
                    break;
                case "ArrowDown" :
                    this.moveObject(this.player,Direction.DOWN);
                    break;
                case "ArrowLeft" :
                    this.moveObject(this.player,Direction.LEFT);
                    break;
                case "ArrowRight" :
                    this.moveObject(this.player,Direction.RIGHT);
                    break;
            }
            if(this.checkWin()) this.nextLevel();
            else this.refreshDisplay();
        })
    }

    protected setupLevel():void{
        this.player = new Player(Math.round(this.width/2),Math.round(this.height/2));
        this.holes = [];
        this.rocks = [];

        for(let i = 0; i<this.level*2; i++){
            let valid_point : Point = this.getRandFreePos(2);
            this.rocks.push(new Rock(valid_point.getX(),valid_point.getY()));
            valid_point = this.getRandFreePos();
            this.holes.push(new Hole(valid_point.getX(),valid_point.getY()));
        }

        this.refreshDisplay();
    }

    protected getRandFreePos(padding:number=0):Point{
        let point : Point;

        do{
            const x : number = Math.floor( Math.random() * (this.width - padding) ) + padding;
            const y : number = Math.floor( Math.random() * (this.height - padding) ) + padding;
            point = new Point(x,y);
        }while( point.touchPoints( this.getAllPoints() ) != null );
        
        return point;
    }

    protected moveObject( movable : Movable, dir : Direction ) : boolean{
        movable.move(dir);
        let success : boolean = true;

        if(movable.touchWalls(this.width,this.height)) success = false;
        
        const obstacle : Point | null = movable.touchPoints( this.getAllPoints() );

        if(obstacle instanceof Hole){
            if(movable instanceof Player)  success = false;
            else if(movable instanceof Rock) {
                movable.fall();
                obstacle.fill();
            }
        }
        else if(obstacle instanceof Movable){
            success = this.moveObject(obstacle,dir);
        }


        if(!success) movable.revertMove();
        return success;

    }

    protected checkWin():boolean{

        for(const hole of this.holes){
            if(!hole.isFilled()) return false;
        }

        return true;
    }

    protected nextLevel():void{
        this.level++;
        this.setupLevel();
    }

    public getScore():number{
        return this.level;
    }

    public getAllPoints() : Point[]{
        return (this.holes as Point[]).concat(this.rocks).concat([this.player]);
    }

    protected refreshDisplay():void{
        this.display.draw(this);
    }
}