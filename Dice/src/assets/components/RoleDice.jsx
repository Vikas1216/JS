import React from "react";
import styled from "styled-components";
import { useState } from "react";

const RoleDice = ({ currentDice, roleDice }) => {
  return (
    <DiceContainer>
      <div>
        <img
          src={`/images/dice_${currentDice}.png`}
          alt={`Dice ${currentDice}`}
          onClick={roleDice}
        />
      </div>
      <p>Click on the dice to roll</p>
    </DiceContainer>
  );
};

export default RoleDice;

const DiceContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-top: 20px;

  img {
    cursor: pointer;
  }
  p {
    font-size: 24px;
    font-weight: 500;
  }
`;
