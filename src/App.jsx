import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [display, setDisplay] = useState("")

  const playSound = (key) => {
    const audio = document.getElementById(key)
    if (audio) {
      audio.currentTime = 0 // rewind to start so it can play again
      audio.play()
      setDisplay(audio.parentElement.id) // show the pad's id in #display
    }
  }

  const handleDrumPadClick = (event) => {
    const target = event.target.closest('.drum-pad')
    if (target) {
      const key = target.textContent.trim()
      playSound(key)
    }
  }

  useEffect(() => {
    const handleKeyDown = (e) => {
      playSound(e.key.toUpperCase())
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [])

  return (
    <div className="App">
      <div id="drum-machine">
        <div className="drum-pad-container">
          <div className="drum-pad-row">
            <div className="drum-pad" id="Heater-1" onClick={handleDrumPadClick}>
              Q
              <audio className="clip" id="Q" src="https://s3.amazonaws.com/freecodecamp/drums/Heater-1.mp3" />
            </div>
            <div className="drum-pad" id="Heater-2" onClick={handleDrumPadClick}>
              W
              <audio className="clip" id="W" src="https://s3.amazonaws.com/freecodecamp/drums/Heater-2.mp3" />
            </div>
            <div className="drum-pad" id="Heater-3" onClick={handleDrumPadClick}>
              E
              <audio className="clip" id="E" src="https://s3.amazonaws.com/freecodecamp/drums/Heater-3.mp3" />
            </div>
          </div>
          <div className="drum-pad-row">
            <div className="drum-pad" id="Heater-4" onClick={handleDrumPadClick}>
              A
              <audio className="clip" id="A" src="https://s3.amazonaws.com/freecodecamp/drums/Heater-4_1.mp3" />
            </div>
            <div className="drum-pad" id="Clap" onClick={handleDrumPadClick}>
              S
              <audio className="clip" id="S" src="https://s3.amazonaws.com/freecodecamp/drums/Heater-6.mp3" />
            </div>
            <div className="drum-pad" id="Open-HH" onClick={handleDrumPadClick}>
              D
              <audio className="clip" id="D" src="https://s3.amazonaws.com/freecodecamp/drums/Dsc_Oh.mp3" />
            </div>
          </div>
          <div className="drum-pad-row">
            <div className="drum-pad" id="Kick-n-Hat" onClick={handleDrumPadClick}>
              Z
              <audio className="clip" id="Z" src="https://s3.amazonaws.com/freecodecamp/drums/Kick_n_Hat.mp3" />
            </div>
            <div className="drum-pad" id="Kick" onClick={handleDrumPadClick}>
              X
              <audio className="clip" id="X" src="https://s3.amazonaws.com/freecodecamp/drums/RP4_KICK_1.mp3" />
            </div>
            <div className="drum-pad" id="Closed-HH" onClick={handleDrumPadClick}>
              C
              <audio className="clip" id="C" src="https://s3.amazonaws.com/freecodecamp/drums/Cev_H2.mp3" />
            </div>
          </div>
        </div>
        <div id="display">{display}</div>
      </div>
    </div>
  )
}

export default App
