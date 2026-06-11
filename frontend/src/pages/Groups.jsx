import { useEffect, useState } from "react";
import "./Groups.css";

import {
  FaEdit,
  FaTrash,
  FaUsers,
  FaPlus,
} from "react-icons/fa";

function Groups() {
  const [groups, setGroups] = useState([]);
  const [name, setName] = useState("");
  const [memberName, setMemberName] = useState("");

  const API = "http://localhost:8080/groups";

  // 📥 GET ALL GROUPS
  useEffect(() => {
    fetch(API)
      .then(res => res.json())
      .then(data => setGroups(data))
      .catch(err => console.log(err));
  }, []);

  // ➕ ADD GROUP
  function addGroup() {
    if (name.trim() === "") return;

    fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: name.trim(),
        members: []
      })
    })
      .then(res => res.json())
      .then(newGroup => {
        setGroups([...groups, newGroup]);
        setName("");
      })
      .catch(err => console.log(err));
  }

  // ❌ DELETE GROUP
  function deleteGroup(id) {
    fetch(`${API}/${id}`, {
      method: "DELETE"
    })
      .then(() => {
        setGroups(groups.filter(g => g.id !== id));
      })
      .catch(err => console.log(err));
  }

  // ✏ EDIT GROUP
  function editGroup(group) {
    const newName = prompt("Modifier le groupe :", group.name);

    if (!newName || newName.trim() === "") return;

    fetch(`${API}/${group.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...group,
        name: newName.trim()
      })
    })
      .then(res => res.json())
      .then(updated => {
        setGroups(groups.map(g => g.id === group.id ? updated : g));
      })
      .catch(err => console.log(err));
  }

  // ➕ ADD MEMBER
  function addMember(group) {
    if (memberName.trim() === "") return;

    fetch(`${API}/${group.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...group,
        members: [...group.members, memberName.trim()]
      })
    })
      .then(res => res.json())
      .then(updated => {
        setGroups(groups.map(g => g.id === group.id ? updated : g));
        setMemberName("");
      })
      .catch(err => console.log(err));
  }

  // ✏ EDIT MEMBER
  function editMember(group, index) {
    const old = group.members[index];
    const newName = prompt("Modifier membre :", old);

    if (!newName || newName.trim() === "") return;

    const updatedMembers = [...group.members];
    updatedMembers[index] = newName.trim();

    fetch(`${API}/${group.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...group,
        members: updatedMembers
      })
    })
      .then(res => res.json())
      .then(updated => {
        setGroups(groups.map(g => g.id === group.id ? updated : g));
      })
      .catch(err => console.log(err));
  }

  // ❌ DELETE MEMBER
  function deleteMember(group, index) {
    const updatedMembers = group.members.filter((_, i) => i !== index);

    fetch(`${API}/${group.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...group,
        members: updatedMembers
      })
    })
      .then(res => res.json())
      .then(updated => {
        setGroups(groups.map(g => g.id === group.id ? updated : g));
      })
      .catch(err => console.log(err));
  }

  return (
    <div className="groups-container">

      {/* TITLE */}
      <h2 className="groups-title">
        <FaUsers /> Groupes
      </h2>

      {/* CREATE GROUP */}
      <div className="group-form">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nom du groupe"
        />

        <button onClick={addGroup} className="btn-add">
          Ajouter groupe
        </button>
      </div>

      {/* LIST */}
      <div className="group-list">

        {groups.length === 0 ? (
          <p className="empty">Aucun groupe</p>
        ) : (
          groups.map((group) => (
            <div className="group-card" key={group.id}>

              {/* GROUP NAME */}
              <div className="group-name">
                {group.name}
              </div>

              {/* MEMBERS */}
              <div className="members">
                {group.members?.map((m, i) => (
                  <div key={i} className="member-item">

                    <span className="member">{m}</span>

                    <div className="member-actions">

                      <button
                        className="btn-edit-small"
                        onClick={() => editMember(group, i)}
                      >
                        ✏
                      </button>

                      <button
                        className="btn-delete-small"
                        onClick={() => deleteMember(group, i)}
                      >
                        🗑
                      </button>

                    </div>

                  </div>
                ))}
              </div>

              {/* ADD MEMBER */}
              <div className="add-member-box">
                <input
                  value={memberName}
                  onChange={(e) => setMemberName(e.target.value)}
                  placeholder="Ajouter membre"
                />

                <button
                  className="btn-member"
                  onClick={() => addMember(group)}
                >
                  <FaPlus /> Ajouter
                </button>
              </div>

              {/* ACTIONS GROUP */}
              <div className="group-actions">

                <button
                  className="btn-edit"
                  onClick={() => editGroup(group)}
                >
                  <FaEdit />
                </button>

                <button
                  className="btn-delete"
                  onClick={() => deleteGroup(group.id)}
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

export default Groups;