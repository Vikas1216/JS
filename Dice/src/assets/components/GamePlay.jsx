import React from "react";
import TotalScore from "./TotalScore";
import NumberSelector from "./NumberSelector";
import styled from "styled-components";
import RoleDice from "./RoleDice";
import { useState } from "react";
import { Button } from "../../styled/Button";
import { OutlineButton } from "../../styled/Button";
import Rules from "./Rules";

const GamePlay = () => {
  const [score, setScore] = useState(10);
  const [selectedNumber, setSelectedNumber] = useState();
  const [currentDice, setCurrentDice] = useState(1);
  const [error, setError] = useState("");
  const [showRules, setShowRules] = useState(false);

  const roleDice = () => {
    if (selectedNumber === undefined) {
      setError("Please select a number before rolling the dice.");
      return;
    }
    setError("");
    const randomNumber = Math.floor(Math.random() * 6) + 1;
    setCurrentDice(randomNumber);

    if (randomNumber === selectedNumber) {
      setScore((prevScore) => prevScore + selectedNumber);
    } else {
      setScore((prevScore) => prevScore - 1);
    }
    setSelectedNumber(undefined);
  };

  const resetGame = () => {
    setScore(0);
    setSelectedNumber(undefined);
    setCurrentDice(1);
    setError("");
  };

  return (
    <MainContainer>
      <div className="top_content">
        <TotalScore score={score} />
        <NumberSelector
          error={error}
          setError={setError}
          selectedNumber={selectedNumber}
          setSelectedNumber={setSelectedNumber}
        />
      </div>
      <RoleDice currentDice={currentDice} roleDice={roleDice} />
      <div className="btns">
        <OutlineButton onClick={resetGame}>Reset Game</OutlineButton>
        <Button onClick={() => setShowRules(!showRules)}>
          {showRules ? "Hide Rules" : "Show Rules"}
        </Button>
      </div>
      {showRules && <Rules />}
    </MainContainer>
  );
};

export default GamePlay;

const MainContainer = styled.main`
  .top_content {
    background-color: aqua;
    display: flex;
    padding-top: 30px;
    justify-content: space-around;
    align-items: center;
  }
  .btns {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    gap: 20px;
  }
`;
