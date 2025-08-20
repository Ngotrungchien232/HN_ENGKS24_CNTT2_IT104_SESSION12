import React, { Component } from "react";

export default class ColorBox extends Component {
  render() {
    return (
      <div style={{ display: "flex" }}>
        <div
          style={{
            width: "200px",
            height: "200px",
            backgroundColor: "red",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            fontWeight: "bold",
            margin: "10px",
          }}
        >
          Box
        </div>

        <div
          style={{
            width: "200px",
            height: "200px",
            backgroundColor: "blue",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            fontWeight: "bold",
            margin: "10px",
          }}
        >
          Box
        </div>

        <div
          style={{
            width: "200px",
            height: "200px",
            backgroundColor: "green",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            fontWeight: "bold",
            margin: "10px",
          }}
        >
          Box
        </div>
      </div>
    );
  }
}
