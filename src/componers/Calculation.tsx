import React, { Component } from 'react'

export default class Calculation extends Component {
  render() {
    return (
     <> 
     <h2 style={{color: "black"}}>Danh sách kết quả </h2>
     {/* hiển thị các kết quả phép tính  */}
     <p>10 + 10 = { 10 + 10}</p>
     <p>10 - 10 = { 10 - 10}</p>
     <p>10 * 10 = { 10 * 10}</p>
     <p>10 / 10 = { 10 / 10}</p>
     </>
    )
  }
}
