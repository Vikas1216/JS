import React from "react";
import Navbar from "./assets/components/Navbar";
import ContactCard from "./assets/components/ContactCard";


const App = () => {
  return (
    <div className="bg-red-500 max-w-sm mx-auto ">
      <Navbar />
     
      <ContactCard />
    </div>
  );
};

export default App;
