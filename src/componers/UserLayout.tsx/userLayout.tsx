import React from "react";
import Header from "./Header";
import Navbar from "./Navbar";
import Menu from "./Menu";
import Main from "./Main";
import Article from "./Article";

const UserLayout: React.FC = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      {/* Header */}
      <Header />
      {/* Navbar */}
      <Navbar />

      {/* Nội dung chính */}
      <div style={{ display: "flex", flex: 1 }}>
        <Menu />
        <Main />
        <Article />
      </div>
    </div>
  );
};

export default UserLayout;
