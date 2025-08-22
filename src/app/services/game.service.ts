import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  public gameState=[3,3,3,3,3,3,3,3,3]
  public winningPosition=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
  ]

  public gameOver=false;
  public chance=0;
  public draw=false;
  public winner=3;

  constructor(){}

  changeGameState(position:number){
    //buttion click
    if(this.gameOver){
      // check game over
      alert("Game is already over!!")
      return;
    }

    if(this.gameState[position]!==3)
    {
      alert('Position is already occupied!!')
      return
    }

    //if possion block ==3
    this.gameState[position]=this.chance;
    
    //check for winner
     if(this.checkWinner())
     {
        this.gameOver=true;
        this.winner=this.chance;
        return;

     }


     //if no winner then check for draw
     if(this.checkDraw())
     {


      this.gameOver=true;
      this.draw=true;
      return;

     }

     //no winner and no draw
     this.chance=this.chance==0?1:0;


  }

  checkWinner(){
    for(let i=0;i<this.winningPosition.length;i++)
    {
       let winningSubArray= this.winningPosition[i];
       if(this.gameState[winningSubArray[0]]===this.gameState[winningSubArray[1]] 
        && this.gameState[winningSubArray[1]]===this.gameState[winningSubArray[2]] 
        && this.gameState[winningSubArray[0]]!==3)
        {
          return true;
        }
       
    }
    return false
  }

  checkDraw(){

    for(let i=0;i<this.gameState.length;i++)
    {
      console.log("this.gameState[i]==3"+(this.gameState[i]==3));
      console.log("this.gameState[i]===3"+(this.gameState[i]===3));
      
      if(this.gameState[i]==3)
      {
          return false;
      }
    }

    return true;

  }

  //restart the game
  restartGame(){
    this.gameState=[3,3,3,3,3,3,3,3,3]
    this.gameOver=false;
    this.chance=0;
    this.draw=false;
    this.winner=3;
  }
      

  
}
