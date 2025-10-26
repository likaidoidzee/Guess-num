import { useEffect, useState } from "react";
import "./App.css";

function App() {

  const [address, setAddress] = useState ("./dice-1.png");
  const [current,setCurrent] = useState (0);
  const [player,setPlayer] = useState (false);
  const [leftPlayer, setLeftPlayer] = useState (0) ;
  const [righplayer, setRightPlayer] = useState (0);
  console.log("Testing branch");

  
  useEffect( ()=> {
   if(leftPlayer >=100){
   alert("Player 1 Winner!");
   }else if (righplayer >= 100) {
    alert("Player 2 Winner");
   }
  } , [leftPlayer, righplayer]);

  function RandomNumber() {
  const x = Math.floor(Math.random() * 6) + 1;
 
     if (x !== 1){
      setCurrent (current + x);
      
     } else{
      setCurrent (0);
      setPlayer(!player);
     }

        if(x === 1){
          setAddress("./dice-1.png");
        }else if (x === 2) {
          setAddress ("./dice-2.png");
        }else if (x === 3) {
          setAddress("./dice-3.png");
        } else if (x === 4){
          setAddress("./dice-4.png");
        }else if (x === 5){
          setAddress("./dice-5.png");
        }else if (x === 6){
          setAddress("./dice-6.png");
        }
      
  }

  function Hold () {
    if (player === false){
      setLeftPlayer( leftPlayer + current);
  
    } else{
      setRightPlayer (righplayer + current);
    }

    setPlayer (!player);
    setCurrent (0);
  }
  function NewGame(){
    setLeftPlayer(0);
    setRightPlayer(0);
    setCurrent(0);
    setPlayer(0);
  }

  return (
    <>
      <main>
        <div className="mainBox">
          <div className="box1" style={{backgroundColor: player === false ? "pink" : "palevioletred"}}>
            <h1 className="player1">Player 1</h1>
            <span className="livePoint1">{leftPlayer}</span>
            <div className="currentBox">
              <span className="current">current</span>
              <span className="currentPoint">{player === false ? current : 0}</span>
            </div>
          </div>
          <div className="box2" style={{backgroundColor: player === false ? "palevioletred" : "pink"}}>
            <h1 className="player1">Player 2</h1>
            <span className="livePoint2">{righplayer}</span>
            <div className="currentBox">
              <span className="current">CURRENT</span>
              <span className="currentPoint">{player === true ? current : 0}</span>
            </div>
          </div>
          <button onClick={RandomNumber} className="rollDice">
            Roll Dice
          </button>
          <button onClick={Hold} className="hold">Hold</button>
          <button onClick={NewGame} className="new Game">New game</button>
          <img src={address}/>
        </div>
      </main>
    </>
  );
}

export default App;
