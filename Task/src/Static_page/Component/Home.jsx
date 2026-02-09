import { useState } from "react";
import Nav from "./Nav";
import Intro from "./Intro";
import About from "../Component/About";
import Card from "./Card";
import Access from "./Access";
import Foot from "./Footer";

// Nav assets
import logo from "../../assets/Static/logo_light.png";
import navSocial1 from "../../assets/Static/social_light1.png";
import navSocial2 from "../../assets/Static/social_light2.png";

// Card assets
import product1 from "../../assets/Static/product1.png";
import product2 from "../../assets/Static/product2.png";
import product3 from "../../assets/Static/product3.png";

// Footer assets ✅ (FIXED)
import footLogo from "../../assets/Static/logo.png";
import footSocial1 from "../../assets/Static/social1.png";
import footSocial2 from "../../assets/Static/social2.png";

function Home() {
  const [data] = useState([
    {
      title: "Product 1",
      details: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      image: product1,
    },
    {
      title: "Product 2",
      details: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      image: product2,
    },
    {
      title: "Product 3",
      details: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      image: product3,
    },
  ]);

  return (
    <>
      <Nav logo={logo} so1={navSocial1} so2={navSocial2} />

      <Intro />
      <About />

      {data.map((item, index) => (
        <Card key={index} details={item} />
      ))}

      <Access />

      <Foot logo={footLogo} so1={footSocial1} so2={footSocial2} />
    </>
  );
}

export default Home;
