import React from "react";

type Props = {
  onEdit: () => void;
  onDelete: () => void;
};

export default function ActionButtons({ onEdit, onDelete }: Props) {
  return (
    <div className="actions">
      <button className="btn btn-edit" onClick={onEdit}>Sửa</button>
      <button className="btn btn-delete" onClick={onDelete}>Xóa</button>
    </div>
  );
}
