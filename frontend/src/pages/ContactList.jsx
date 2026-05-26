import { useEffect, useState } from "react";
import "./ContactList.css";

function ContactList() {

  const [contacts, setContacts] = useState([]);

  useEffect(() => {

    fetch("http://localhost:8080/contacts")
      .then((response) => response.json())
      .then((data) => {
        setContacts(data);
      });

  }, []);

  return (

    <div className="contact-list-container">

      <h1 className="contact-list-title">
        Liste des contacts
      </h1>

      {contacts.map((contact, index) => (

  <div
    className="contact-card"
    key={index}
  >

    <img
      className="contact-avatar"
      src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
      alt="avatar"
    />

    <div className="contact-details">

      <h3 className="contact-name">
        {contact.nom}
      </h3>

      <p className="contact-info">
        {contact.numero}
      </p>

      <p className="contact-info">
        {contact.mail}
      </p>

      <p className="contact-info">
        {contact.adresse}
      </p>

    </div>

  </div>

))}

    </div>
  );
}

export default ContactList;