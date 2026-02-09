import { useState } from "react";
import product1 from "../assets/Card/product1.png";
import product2 from "../assets/Card/product2.png";
import product3 from "../assets/Card/product3.png";
import Card from "./Card";
import "./Card.css";

function Data() {
  const [data, setdata] = useState([
    {
      image: product1,
      title: "Snickers off-white",
      year: "2024",
      brand: "NIKE",
      price: "$30",
    },
    {
      image: product2,
      title: "Snickers off-white",
      year: "2024",
      brand: "NIKE",
      price: "$30",
    },
    {
      image: product3,
      title: "Snickers off-white",
      year: "2024",
      brand: "NIKE",
      price: "$30",
    },
  ]);

  return (
    <>
      <h1>Name</h1>
      <div className="Boss">
        {data.map((eg, index) => (
          <Card key={index} details={eg} />
        ))}
      </div>
    </>
  );
}

export default Data;
