import React, { Component } from 'react'

export default class UserInfo extends Component {
  render() {
   // tạo một hàm showName ở đây 
   const showName =(name: string): string => {
    return name;
   }
    return (
      <>
      <h2 style={{color: "black"}}>Thông tin cá nhân </h2>
      {/* hiển thị thông tin cá nhân  */}
        <p>Họ và Tên: {showName("Ngô Trung Chiến ")}</p>
          <p>giới tính : {showName("Nam ")}</p>
            <p>ngày sinh : {showName("14/10/2005 ")}</p>
              <p>email: {showName("ngotrungchien232@gmail.com")}</p>
                <p>địa chỉ: {showName("bac_bling ")}</p>
      </>
    )
  }
}
