import { useState } from "react";
import { Link } from "react-router-dom";
import "./ContactForm.css";

function ContactForm() {

  const [nom, setNom] = useState("");
  const [numero, setNumero] = useState("");
  const [mail, setMail] = useState("");
  const [adresse, setAdresse] = useState("");

  function enregistrer() {

    const contact = {
      nom,
      numero,
      mail,
      adresse
    };

    fetch("http://localhost:8080/contacts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(contact)
    })
      .then((response) => {

        if (!response.ok) {
          throw new Error("Erreur serveur");
        }

        return response;
      })

      .then(() => {

        console.log("Contact envoyé !");

        // vider formulaire
        setNom("");
        setNumero("");
        setMail("");
        setAdresse("");

      })

      .catch((error) => {
        console.log(error);
      });
  }

  return (

    <div className="form-container">

      <h1 className="form-title">
        Ajouter un contact
      </h1>

      <img
        className="profile-image"
        src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
        alt="profil"
        width="100"
      />

      <input
        className="form-input"
        type="text"
        placeholder="Nom"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
      />

      <input
        className="form-input"
        type="text"
        placeholder="Numéro"
        value={numero}
        onChange={(e) => setNumero(e.target.value)}
      />

      <input
        className="form-input"
        type="email"
        placeholder="Mail"
        value={mail}
        onChange={(e) => setMail(e.target.value)}
      />

      <input
        className="form-input"
        type="text"
        placeholder="Adresse"
        value={adresse}
        onChange={(e) => setAdresse(e.target.value)}
      />

      <button
        className="form-button"
        onClick={enregistrer}
      >
        Enregistrer
      </button>

    </div>
  );
}

export default ContactForm;