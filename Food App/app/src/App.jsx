import styled from "styled-components";
import { useState } from "react";
import { useEffect } from "react";
import SearchResult from "./components/SearchResult";

export const BaseUrl = "http://localhost:9000";
const App = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filteredData, setFilteredData] = useState(null);
  const [selectedButton, setSelectedButton] = useState("All");

  useEffect(() => {
    const fetchFoodData = async () => {
      setLoading(true);
      try {
        const response = await fetch(BaseUrl);
        const jsonData = await response.json();
        setData(jsonData);
        setFilteredData(jsonData);
        // console.log(jsonData);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };
    fetchFoodData();
  }, []);

  const searchFood = (e) => {
    const searchTerm = e.target.value;

    if (!searchTerm) {
      setFilteredData(data);
    } else {
      const filtered = data.filter((food) =>
        food.name.toLowerCase().includes(searchTerm.toLowerCase()),
      );
      setFilteredData(filtered);
    }
    // console.log(searchTerm.target.value);
  };
  // console.log(data);
  const FiltereFood = (category) => {
    if (category === "All") {
      setFilteredData(data);
    } else {
      const filtered = data.filter((food) => food.type === category);
      setFilteredData(filtered);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  const filterBtns = ["all", "breakfast", "lunch", "dinner"];

  return (
    <MainContainer>
      <TopContainer>
        <div className="logo">
          <img src="/Foody.png" alt="Foody Zone" />
        </div>
        <div className="search">
          <input
            type="text"
            placeholder="Search for food..."
            onChange={searchFood}
          />
        </div>
      </TopContainer>
      <FilterContainer>
        {filterBtns.map((category) => (
          <Button
            key={category}
            onClick={() => {
              setSelectedButton(category);
              setFilteredData(
                data.filter((food) =>
                  category === "all"
                    ? true
                    : food.type.toLowerCase() === category.toLowerCase(),
                ),
              );
            }}
            selected={selectedButton === category}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </Button>
        ))}
        {/* <Button
          onClick={() => {
            setSelectedButton("breakfast");
            setFilteredData(
              data.filter((food) =>
                food.type.toLowerCase().includes("breakfast"),
              ),
            );
          }}
          selected={selectedButton === "breakfast"}
        >
          Breakfast
        </Button>
        <Button
          onClick={() => {
            setSelectedButton("lunch");
            setFilteredData(
              data.filter((food) => food.type.toLowerCase().includes("lunch")),
            );
          }}
          selected={selectedButton === "lunch"}
        >
          Lunch
        </Button>
        <Button
          onClick={() => {
            setSelectedButton("dinner");
            setFilteredData(
              data.filter((food) => food.type.toLowerCase().includes("dinner")),
            );
          }}
          selected={selectedButton === "dinner"}
        >
          Dinner
        </Button> */}
      </FilterContainer>
      <SearchResult data={filteredData} />
    </MainContainer>
  );
};

export default App;

const MainContainer = styled.div`
  background-color: #323343;
  color: #fff;
  max-width: 1200px;
  margin: 0 auto;
`;

const TopContainer = styled.div`
  /* Add your styles here */
  min-height: 140px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 5px;

  .logo img {
    height: 40px;
  }

  .search input {
    height: 30px;
    font-size: 16px;
    border-radius: 4px;
    padding: 0px 10px;
    border: none;
  }
`;

const FilterContainer = styled.div`
  /* Add your styles here */
  min-height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 10px;
`;

export const Button = styled.button`
  background-color: ${(props) => (props.selected ? "#ff4500" : "#b63b3b")};
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 8px 16px;
  cursor: pointer;

  &:hover {
    background-color: #ff4500;
  }
`;
