import React from "react";
import Cart from "./Cart";

const Main: React.FC = () => {
  return (
    <div
      style={{
        flex: 1,
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)", // 4 cột
        gridGap: "20px", // khoảng cách giữa các cart
        padding: "20px",
        backgroundColor: "#fff",
      }}
    >
      {Array.from({ length: 16 }).map((_, i) => (
        <Cart key={i} />
      ))}
    </div>
  );
};

export default Main;
