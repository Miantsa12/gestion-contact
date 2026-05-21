import { useEffect, useState } from "react";

function ContactList() {

  const [contacts, setContacts] = useState([]);

  function getContacts() {
    fetch("http://localhost:8080/contacts")
      .then(res => res.json())
      .then(data => setContacts(data));
  }

  useEffect(() => {
    getContacts();
  }, []);

  return (
    <div>
      <h1>Liste des contacts</h1>

      <table border="1">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Numéro</th>
            <th>Mail</th>
            <th>Adresse</th>
          </tr>
        </thead>

        <tbody>
          {contacts.map((c, i) => (
            <tr key={i}>
              <td>{c.nom}</td>
              <td>{c.numero}</td>
              <td>{c.mail}</td>
              <td>{c.adresse}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ContactList;