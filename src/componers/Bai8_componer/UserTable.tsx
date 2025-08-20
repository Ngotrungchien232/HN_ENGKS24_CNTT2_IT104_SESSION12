import React, { useState } from "react";
import type { User } from "../Bai8_componer/Types";
import TableRow from "./TableRow";

const initialUsers: User[] = [
  {
    id: 1,
    fullName: "ngo trung chien",
    dob: "14/10/2005",
    gender: "Nam",
    address: "bac bling",
  },
  {
    id: 2,
    fullName: "le",
    dob: "2/12/12",
    gender: "Nữ",
    address: "campuchia",
  },
];

export default function UserTable() {
  const [users, setUsers] = useState<User[]>(initialUsers);

  const handleEdit = (user: User) => {
    alert(`Sửa: ${user.fullName}`);
  };

  const handleDelete = (id: number) => {
    if (confirm("Bạn có chắc muốn xóa bản ghi này?")) {
      setUsers((prev) => prev.filter((u) => u.id !== id));
    }
  };

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th style={{color: "black"}}>STT</th>
            <th>Họ và tên</th>
            <th>Ngày sinh</th>
            <th>Giới tính</th>
            <th>Địa chỉ</th>
            <th>Hành động</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u, idx) => (
            <TableRow
              key={u.id}
              index={idx + 1}
              user={u}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
