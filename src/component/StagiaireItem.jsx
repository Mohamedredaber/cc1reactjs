import React from "react";

function StagiaireItem({ id, nom, age, supprimer }) {
  return (
    <tr>
      <td>{id}</td>
      <td>{nom}</td>
      <td>{age}</td>
      <td>
        <button type="button" onClick={() => supprimer(id) } className="row-btn row-btn-danger">
          supprimer
        </button>
      </td>
    </tr>
  );
}

export default StagiaireItem;
