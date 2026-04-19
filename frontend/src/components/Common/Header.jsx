import React from "react";
import TopBar from "../Layout/TopBar";
import NavBar from "./NavBar";
const Header = () => {
  return (
    <div>
      <TopBar />
      {/*navbar*/}
      <NavBar />
      {/*Cart drawer*/}
    </div>
  );
};

export default Header;
