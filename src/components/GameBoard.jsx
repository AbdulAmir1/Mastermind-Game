import { useState } from "react"
import ColorGuessCTRL from "./ColorGuessCTRL"
import ColorPicker from "./ColorPicker"



function GameBoard() {

    const colors = ["red", "green", "blue",  "yellow"]

    const nextGuessStyle = {
        width:"100px",
        height: "15px",
        border: "1px solid green"
    }
    

    
    const initPlayerGameInfo = [
        {
            colorCodeGuess: [null, null, null, null],
            correctColorSquareGuesses : 0,
            isDisabled: true
        },
        {
            colorCodeGuess: [null, null, null, null],
            correctColorSquareGuesses : 0,
            isDisabled: true
        },
        {
            colorCodeGuess: [null, null, null, null],
            correctColorSquareGuesses : 0,
            isDisabled: true
        },
        {
            colorCodeGuess: [null, null, null, null],
            correctColorSquareGuesses : 0,
            isDisabled: true
        },
        
    ]

    const [player, setPlayer] = useState("")
    const [secretCode, setSecretCode] = [null, null, null, null]
    // const [nextColorCodeGuess, setNextColorCodeGuess] = useState([null, null, null, null])
    const [endGame, setEndGame] = useState(false)
    const [pickedColor, setPickedColor] = useState(0)

    const [playerGameInfo, setPlayerGameInfo] = useState(initPlayerGameInfo)

    // console.log(playerGameInfo)

    const handleStartNewGameBTNClick = () => {
        console.log("starting new game...")
    }

    const handleEndGameBTNClick = () => {
        console.log("ending game...")
    }
    
    const handlePickedColorChange = (colorIndex) => {
        setPickedColor(colorIndex)
        console.log("player picked  ", colors[pickedColor]," color.")
    }

    const handlePlayerChangeColorGuess= (listIndex, guess) => {
        // setNextColorCodeGuess(guess)
        const playerGameInfoClone = playerGameInfo.map(gI => ({...gI}))
        playerGameInfoClone[listIndex].colorCodeGuess = guess;
        // console.log("player changed color.  Current value:", nextColorCodeGuess)
        // console.log("playerGameInfoClone: ", playerGameInfoClone)
        setPlayerGameInfo(playerGameInfoClone)
    }

    const handlePlayerGuessCheckBTNClick = () => {
        console.log("checking player guess ...")
    }



  return (
    <>
      <h2>Mastermind</h2>
      <h3>Hossam</h3>

      {playerGameInfo.map((nextPlayerGuess, index) => {
        // console.log("next color guess ctrl i=", index)
        return (
            <div>

                {/* <div style={nextGuessStyle}>guess control</div> */}
                <ColorGuessCTRL listItemInx={index} colors={colors} pickedColor={pickedColor} colorCodeGuess={nextPlayerGuess.colorCodeGuess} handlePlayerChangeColorGuess={handlePlayerChangeColorGuess} />
                {/* <hr /> */}
            </div>
        )
      })}
      <ColorPicker colors={colors} selectedColorIndx={pickedColor} onColorSelected={handlePickedColorChange} />

      <button onClick={() => console.log("ending game...")}>End Game</button>
    </>
  )
}

export default GameBoard
