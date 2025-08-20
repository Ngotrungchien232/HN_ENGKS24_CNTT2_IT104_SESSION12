import React from "react";
import type { User } from "../Bai8_componer/Types";
import ActionButtons from "./ActionsButton";

type Props = {
  index: number;
  user: User;
  onEdit: (user: User) => void;
  onDelete: (id: number) => void;
};

export default function TableRow({ index, user, onEdit, onDelete }: Props) {
  return (
    <tr>
      <td style={{ color: "black" }}>{index}</td>
      <td style={{ color: "black" }}>{user.fullName}</td>
      <td style={{ color: "black" }}>{user.dob}</td>
      <td style={{ color: "black" }}>{user.gender}</td>
      <td style={{ color: "black" }}>{user.address}</td>
      <td>
        <ActionButtons
          onEdit={() => onEdit(user)}
          onDelete={() => onDelete(user.id)}
        />
      </td>
    </tr>
  );
}
