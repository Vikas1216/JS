import styled from "styled-components";
import StartGame from "./assets/components/StartGame";
import { useState } from "react";
import GamePlay from "./assets/components/GamePlay";

function App() {
  const [isGameStarted, setIsGameStarted] = useState(false);

  const toggleGamePlay = () => {
    setIsGameStarted((prevState) => !prevState);
  };

  return (
    <>{isGameStarted ? <GamePlay /> : <StartGame toggle={toggleGamePlay} />}</>
  );
}

export default App;
