import React, { Component } from 'react'

export default class FormatName extends Component {
  render() {
    // khai báo hàm formatName 
    const formatName = (firstName: string, lastName: string): string => {
        return firstName + " " + lastName;
    }
    return (
      <>
      <h2 style={{color: "black"}}> Họ và Tên: {formatName("nguyễn văn", "A")}</h2>
      </>
    )
  }
}
