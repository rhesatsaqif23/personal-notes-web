import React from "react";

function NoteActionButton({ variant, onClick, dataTestId }) {
  // Tentukan label dan class berdasarkan variant
  let label = "Delete";
  if (variant === "archive") label = "Arsipkan";
  if (variant === "unarchive") label = "Pindahkan";

  const className =
    variant === "delete"
      ? "note-item__delete-button"
      : "note-item__archive-button";

  return (
    <button
      className={className}
      type="button"
      onClick={onClick}
      data-testid={dataTestId}
    >
      {label}
    </button>
  );
}

export default NoteActionButton;
