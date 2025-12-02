import React from "react";

function Serchbar({ rech, setrech }) {
  return (
    <div>
      <input
        type="search"
        value={rech}
        onChange={(e) => setrech(e.target.value)}
        className="search"
        placeholder="rechercher"
      />
    </div>
  );
}

export default Serchbar;
