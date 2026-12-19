
// import './App.css'

import { useState } from "react"

function PlayerInfo() {

    const [playerName, setPlayerName] = useState("")

  const handleUsrNameInput = (e) => {
    setPlayerName(e.target.value)
  }

  const handleClickOk = () => {
    console.log("Starting New Game...")
  }

  const handleClickCancel = () => {
    console.log("Game Canceled")
  }

  return (
    <>
      <h3>Your Name</h3>
      <input type="text" onInput={handleUsrNameInput} />
      <button onClick={handleClickOk}>Ok</button>
      <button onClick={handleClickCancel}>Cancel</button>
    </>
  )
}

export default PlayerInfo
