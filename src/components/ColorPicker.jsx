
// import './App.css'
// import MainPage from './components/MainPage'

import { useState } from "react"

function ColorPicker({colors, selectedColorIndx, onColorSelected}) {
    const colorsContainer = {
        padding: "4px",
        display:"flex",
        gap: "4px"
    }

    const pickerStyle = {
        width: "15px",
        height: "15px",
        border: "1px solid #000"
    }

    // const [selectedColor, setSelectedColor] = useState(0)
    const [isDisabled, setIsDisabled]=useState(true)

    const handleColorClick = (e, color) => {
        // console.log("selected color:", color)
        // setSelectedColor(color)
        // console.log("selected color state:", selectedColor)
        onColorSelected(color)
    }

    // console.log("colors 0 =", colors[0])
    // console.log("colors=", colors)
  return (
    <>
      <br />
      <div>selected color:</div>
      <div style={{width: "25px", height:"25px", backgroundColor: colors[selectedColorIndx]}}>&nbsp;</div>
      <br />
      <div style={colorsContainer}>
        <div style={{backgroundColor: colors[0], ...pickerStyle}} onClick={(e) => handleColorClick(e, 0)}></div>
        <div style={{backgroundColor: colors[1], ...pickerStyle}} onClick={(e) => handleColorClick(e, 1)}></div>
        <div style={{backgroundColor: colors[2], ...pickerStyle}} onClick={(e) => handleColorClick(e, 2)}></div>
        <div style={{backgroundColor: colors[3], ...pickerStyle}} onClick={(e) => handleColorClick(e, 3)}></div>
      </div>
    </>
  )
}

export default ColorPicker
