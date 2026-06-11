import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./ContactList.css";

import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

function ContactList() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/contacts")
      .then((res) => res.json())
      .then((data) => setContacts(data))
      .catch((err) => console.error("Erreur API:", err));
  }, []);

  function supprimerContact(index) {
    const nouvelleListe = contacts.filter((_, i) => i !== index);
    setContacts(nouvelleListe);
  }

  return (
    <div className="contact-list-container">

      {/* HEADER */}
      <div className="contact-header">

        <h1 className="contact-list-title">
          Liste des contacts
        </h1>

        <Link to="/add-contact" className="btn-add">
          <FaPlus />
          Ajouter contact
        </Link>

      </div>

      {/* LISTE */}
      <div className="contact-list">

        {contacts.length === 0 ? (
          <p className="empty">
            Aucun contact trouvé
          </p>
        ) : (
          contacts.map((contact, index) => (
            <div className="contact-card" key={index}>

              <img
                className="contact-avatar"
                src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                alt="avatar"
              />

              <div className="contact-details">
                <h3>{contact.nom}</h3>
                <p>{contact.numero}</p>
                <p>{contact.mail}</p>
                <p>{contact.adresse}</p>
              </div>

              <div className="contact-actions">

                <button className="btn-edit">
                  <FaEdit />
                  
                </button>

                <button
                  className="btn-delete"
                  onClick={() => supprimerContact(index)}
                >
                  <FaTrash />
                  
                </button>

              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default ContactList;