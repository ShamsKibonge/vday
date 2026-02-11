import React, { useState } from 'react';
import './App.css';
import youpiGif from './youpi.gif'; // Import the local GIF
import pleaseGif from './please.gif'; // Import the new please GIF

function App() {
  const [noButtonStyle, setNoButtonStyle] = useState({});
  const [yesClicked, setYesClicked] = useState(false);

  const handleNoButtonMouseMove = () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    setNoButtonStyle({ position: 'absolute', left: x, top: y });
  };

  const handleYesButtonClick = () => {
    setYesClicked(true);
  };

  return (
    <div className="App">
      <header className="App-header">
        {yesClicked ? (
          <div className="celebration">
            <h1>Youpiieee! Can't wait!</h1>
            <img src={youpiGif} className="youpi-gif" alt="Youpi GIF" />
          </div>
        ) : (
          <>
            <img src={pleaseGif} className="please-gif" alt="Please GIF" />
            <h1>Hi Mira,</h1>
            <h2>Will you be my Valentine for the 14th of February 2026?</h2>
            <div className="buttons">
              <button className="yes-button" onClick={handleYesButtonClick}>
                Yes
              </button>
              <button
                className="no-button"
                style={noButtonStyle}
                onMouseMove={handleNoButtonMouseMove}
                onClick={handleNoButtonMouseMove}
              >
                No
              </button>
            </div>
          </>
        )}
      </header>
      <footer className="footer-signature">
        by ShamsKibonge
      </footer>
    </div>
  );
}

export default App;
