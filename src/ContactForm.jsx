import { useState } from "react";
import "./App.css";

function ContactForm() {

  const [nom, setNom] = useState("");
  const [numero, setNumero] = useState("");
  const [mail, setMail] = useState("");
  const [adresse, setAdresse] = useState("");
  const [contacts, setContacts] = useState([]);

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
  .then(() => {
    console.log("Contact envoyé !");
  });
}

  return (

    <div className="Form">
    <div>

      <img
        src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
        alt="profil"
        width="100"
      />

    </div>
      <input
        type="text"
        placeholder="Nom"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
      />

      <input
        type="text"
        placeholder="Numéro"
        value={numero}
        onChange={(e) => setNumero(e.target.value)}
      />

      <input
        type="email"
        placeholder="Mail"
        value={mail}
        onChange={(e) => setMail(e.target.value)}
      />

      <input
        type="text"
        placeholder="Adresse"
        value={adresse}
        onChange={(e) => setAdresse(e.target.value)}
      />

      <button onClick={enregistrer}>
        Enregistrer
      </button>

    </div>
  );
}

export default ContactForm;