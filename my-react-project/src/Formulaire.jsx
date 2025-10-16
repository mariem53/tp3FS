// src/Formulaire.jsx
import React, { useState } from "react";

function Formulaire() {
  const [nom, setNom] = useState(""); // État pour suivre le champ de texte

  // Fonction déclenchée au clic du bouton
  const handleClick = () => {
    if (nom.trim() !== "") {
      alert(`Bonjour, ${nom} !`);
    } else {
      alert("Veuillez entrer un nom.");
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Entrez votre nom"
        value={nom}
        onChange={(e) => setNom(e.target.value)} // Met à jour l'état
      />
      <button onClick={handleClick}>Dire Bonjour</button>
    </div>
  );
}

export default Formulaire;
