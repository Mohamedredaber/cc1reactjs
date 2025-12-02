import React from "react";
import StagiaireItem from "./StagiaireItem";

function StafgiaireList({ Listfitred, supprimer }) {
  return (
    <>
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <td>id</td>
            <td>nom</td>
            <td>age</td>
            <td>action</td>
        
          </tr>
        </thead>
        <tbody>
          {Listfitred.length === 0 ? (
           <tr className="empty-row">
              <td colSpan="4">Aucun stagiaire trouvé</td>
            </tr>
          ) : (
            Listfitred.map((elem) => (
              <StagiaireItem key={elem.id} {...elem} supprimer={supprimer} />
            ))
          )}
        </tbody>
      </table>
            </div>
    </>
  );
}

export default StafgiaireList;
