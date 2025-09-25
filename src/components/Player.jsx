import React, { useState } from "react";

function Player({ initialName, symbol, isActive, onNameChange }) {
  const [playerName, setPlayerName] = useState(initialName);
  const [isEditing, setIsEditing] = useState(false);

  function handleEditClick() {
    setIsEditing((editing) => !editing);
    if (isEditing)
      // Only call onNameChange when we are switching from editing to not editing
      onNameChange(symbol, playerName);
  }

  function handleChange(event) {
    console.log();
    setPlayerName(event.target.value);
  }

  let editablelayerName = <span className="player-name">{playerName}</span>;
  //let btnCaption = "Edit";

  if (isEditing) {
    editablelayerName = (
      <input type="text" required value={playerName} onChange={handleChange} />
    );
    //btnCaption = "Save";
  }

  return (
    <li className={isActive ? "active" : undefined}>
      <span className="player">
        {editablelayerName}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handleEditClick}>{isEditing ? "Save" : "Edit"}</button>
    </li>
  );
}

export default Player;
