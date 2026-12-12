import React from "react";
import styled from "styled-components";
import { BaseUrl } from "../App.jsx";
import { Button } from "../App.jsx";

const SearchResult = ({ data }) => {
  return (
    <FoodCardContainer>
      {data &&
        data.map((food) => (
          <FoodCards key={food.name}>
            <div className="food_image">
              <img src={BaseUrl + food.image} alt={food.name} />
            </div>
            <div className="food_info">
              <div className="info">
                <h3>{food.name}</h3>
                <p>{food.text}</p>
              </div>
              <Button>${food.price.toFixed(2)}</Button>
            </div>
          </FoodCards>
        ))}
    </FoodCardContainer>
  );
};

export default SearchResult;

const FoodCardContainer = styled.section`
  /* Add your styles here */
  display: flex;
  background-image: url("/bg.png");
  height: calc(100vh - 260px);
  flex-direction: column;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 20px;
  padding: 20px;
`;

export const FoodCards = styled.div`
  background-color: #444;
  border-radius: 8px;
  width: 340px;
  height: 170px;

  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border: 1px solid #555;
  font-size: 14px;
  text-wrap: wrap;
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  align-items: center;
`;
