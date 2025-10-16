// src/ListeCourses.jsx
import React, { useState } from "react";

function ListeCourses() {
  const [articles, setArticles] = useState([]); // Tableau des articles
  const [nouvelArticle, setNouvelArticle] = useState(""); // Champ de saisie

  // Fonction pour ajouter un article à la liste
  const ajouterArticle = () => {
    if (nouvelArticle.trim() !== "") {
      setArticles([...articles, nouvelArticle]); // Ajoute l'article au tableau
      setNouvelArticle(""); // Réinitialise le champ
    }
  };

  return (
    <div>
      <h2>Liste de courses</h2>
      <input
        type="text"
        placeholder="Ajouter un article"
        value={nouvelArticle}
        onChange={(e) => setNouvelArticle(e.target.value)}
      />
      <button onClick={ajouterArticle}>Ajouter</button>

      <ul>
        {articles.map((article, index) => (
          <li key={index}>{article}</li> // Affiche chaque article
        ))}
      </ul>
    </div>
  );
}

export default ListeCourses;
