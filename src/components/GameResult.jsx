
// import './App.css'
// import MainPage from './components/MainPage'

import { useState } from "react"

function GameResult() {
    const [show, setShow] = useState(false)

    const handleOkClick = () => {
        setShow(false);
    }
  return (
    <>
      <h2>YOU</h2>
      <button>OK</button>
    </>
  )
}

export default GameResult
