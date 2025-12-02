import { useState } from "react";
import Serchbar from "./component/Serchbar";
import StafgiaireList from "./component/StafgiaireList";
import './App.css'
function App() {
  const initialevalue = [
    { id: 1, nom: "hamid", age: 22 },
    { id: 2, nom: "yasir", age: 23 },
  ];

  const [recherche, setrecherche] = useState("");
  const [nomst, setnomst] = useState("");
  const [agest, setagest] = useState(""); // garder string pour input contrôlé
  const [ListeStagiaire, setlistestagiare] = useState(initialevalue);

  const validnom = nomst.length > 0;
  const validage = Number(agest) > 0;

  const handelsubmit = (e) => {
    e.preventDefault();
    setlistestagiare((prev) => [
      ...prev,
      { id: Date.now(), nom: nomst, age: Number(agest) },
    ]);
    setagest("");
    setnomst("");
  };

  const supprimer = (id) => {
    setlistestagiare((prev) => prev.filter((elem) => elem.id !== id));
  };
  const Listfitred = ListeStagiaire.filter((elem) =>
    elem.nom.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
  <div className="app-wrapper">
    <div className="card">
      <form action="" onSubmit={handelsubmit}>
     
        <Serchbar rech={recherche} setrech={setrecherche} />
        <div className="agename"> 

        <input
          type="text"
          value={nomst}
          onChange={(e) => setnomst(e.target.value)}
          className="input"
          placeholder="saisir le nom"
          />
        <input
          type="number"
          value={agest}
          onChange={(e) => setagest(e.target.value)}
          className="input"
          placeholder="saisir age"
        />
          </div>
        <StafgiaireList
          Listfitred={Listfitred}
          ListeStagiaire={ListeStagiaire}
          supprimer={supprimer}
        />
 
        <button type="submit" disabled={!validage || !validnom}>
          ajoute
        </button>
      </form>
          </div>
    </div>
  );
}

export default App;
