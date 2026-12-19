
// import './App.css'
// import MainPage from './components/MainPage'

import { useState } from "react"

function ColorGuessCTRL({listItemInx, colors, pickedColor=0, colorCodeGuess, handlePlayerChangeColorGuess}) {

    const containerStyle = {
        display: "flex",
        border: "1px solid #black"
    }

    const colorGuessStyleContainer = {
        display: "flex",
        flexDirection:"row",
        gap: "5px",
    }

    const colorGuessStyle = {
        // display: "flex",
        // gap: "5px",
        width: "13px",
        height: "13px",
        border: "1px solid black"
    }
    
    const colorGuessResultStyle = {
        display: "inline-block",
        width: "13px",
        height: "13px",
        border: "1px solid black",
        margin: "5px"
    }

    // const [playerGuesses, setPlayerGuesses] = useState([null, null, null, null])
    const [correctGuessesCount, setCorrectGuessesCount] = useState(0)
    const [isDoneButtonEnabledk, setIsDoneButtonEnabled] = useState(false)
    const [enabled, setEnabled] = useState(false)

    const handleSquareClick = (e, square) => {
        // console.log("color list index: ",listItemInx,", square no. ", square, " set to ", colors[pickedColor])
        const newGuess = [...colorCodeGuess];
        newGuess[square] = pickedColor
        handlePlayerChangeColorGuess(listItemInx, newGuess)
        // setPlayerGuesses(newGuess)
        // console.log("player new guess: ", playerGuesses)
    }

    const handleOkbuttonClick = () => {
        console.log("checking plyer guess . . .")
    }

    // console.log("ColorGuessCTRL colors: ", colors)
    // console.log("ColorGuessCTRL index: ", listItemInx)

  return (
    <>
      <section style={containerStyle}>
        <div style={colorGuessStyleContainer}>
            {
                colorCodeGuess.map((colorSqrGuess, index) => (
                    colorSqrGuess === null ?
                        <div style={{backgroundColor: "#fff", ...colorGuessStyle}} onClick={(e) => handleSquareClick(e, index)}></div>
                    :
                    <div style={{backgroundColor: colors[colorSqrGuess], ...colorGuessStyle}} onClick={(e) => handleSquareClick(e, index)}></div>
                ))
                
            }
           
        </div>
        <div>
            <div>
                <div style={colorGuessResultStyle}></div>
                <div style={colorGuessResultStyle}></div>
            </div>
            <div>
                <div style={colorGuessResultStyle}></div>
                <div style={colorGuessResultStyle}></div>
            </div>
        </div>
        <button onClick={handleOkbuttonClick}>Ok</button>
      </section>
    </>
  )
}

export default ColorGuessCTRL
