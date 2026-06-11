package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strings"
)


// ===================== CONTACT =====================
type Contact struct {
	Nom     string `json:"nom"`
	Numero  string `json:"numero"`
	Mail    string `json:"mail"`
	Adresse string `json:"adresse"`
}

var contacts = []Contact{}

func contactsHandler(w http.ResponseWriter, r *http.Request) {

	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")

	fmt.Println("➡️ CONTACTS REQUEST:", r.Method)

	if r.Method == "OPTIONS" {
		return
	}

	// POST
	if r.Method == "POST" {
		var c Contact
		json.NewDecoder(r.Body).Decode(&c)

		contacts = append(contacts, c)

		// 🔥 LOG
		fmt.Println("✅ Contact ajouté :", c)

		w.WriteHeader(http.StatusCreated)
		json.NewEncoder(w).Encode(c)
		return
	}

	// GET
	if r.Method == "GET" {
		fmt.Println("📥 Liste contacts demandée")
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(contacts)
		return
	}

	http.Error(w, "Méthode non autorisée", http.StatusMethodNotAllowed)
}


// ===================== GROUP =====================
type Group struct {
	ID      int      `json:"id"`
	Name    string   `json:"name"`
	Members []string `json:"members"`
}

var groups = []Group{}
var groupID = 1

func groupsHandler(w http.ResponseWriter, r *http.Request) {

	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")

	fmt.Println("➡️ GROUPS REQUEST:", r.Method, r.URL.Path)

	if r.Method == "OPTIONS" {
		return
	}

	// GET
	if r.Method == "GET" {
		fmt.Println("📥 Liste groupes demandée")
		json.NewEncoder(w).Encode(groups)
		return
	}

	// POST
	if r.Method == "POST" {
		var g Group
		json.NewDecoder(r.Body).Decode(&g)

		g.ID = groupID
		groupID++

		groups = append(groups, g)

		// 🔥 LOG
		fmt.Println("✅ Groupe créé :", g)

		json.NewEncoder(w).Encode(g)
		return
	}

	// PUT
	if r.Method == "PUT" {
		id := getID(r.URL.Path)

		var updated Group
		json.NewDecoder(r.Body).Decode(&updated)

		for i, g := range groups {
			if g.ID == id {
				updated.ID = id
				groups[i] = updated

				// 🔥 LOG
				fmt.Println("✏️ Groupe modifié :", updated)

				json.NewEncoder(w).Encode(updated)
				return
			}
		}
	}

	// DELETE
	if r.Method == "DELETE" {
		id := getID(r.URL.Path)

		for i, g := range groups {
			if g.ID == id {
				groups = append(groups[:i], groups[i+1:]...)

				// 🔥 LOG
				fmt.Println("🗑 Groupe supprimé ID :", id)

				w.WriteHeader(http.StatusNoContent)
				return
			}
		}
	}

	http.Error(w, "Méthode non autorisée", http.StatusMethodNotAllowed)
}


// ===================== UTIL =====================
func getID(path string) int {
	parts := strings.Split(path, "/")
	var id int
	fmt.Sscanf(parts[len(parts)-1], "%d", &id)
	return id
}


// ===================== HOME =====================
func homeHandler(w http.ResponseWriter, r *http.Request) {
	fmt.Println("🏠 Home hit")
	fmt.Fprintln(w, "API GO fonctionne 🚀")
}


// ===================== MAIN =====================
func main() {

	http.HandleFunc("/", homeHandler)
	http.HandleFunc("/contacts", contactsHandler)
	http.HandleFunc("/groups", groupsHandler)
	http.HandleFunc("/groups/", groupsHandler)

	fmt.Println("🚀 Serveur lancé sur http://localhost:8080")

	http.ListenAndServe(":8080", nil)
}