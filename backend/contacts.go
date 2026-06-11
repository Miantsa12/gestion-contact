package main
import (
	"fmt"
	"net/http"
	"encoding/json"
)

type Contact struct {
	Nom     string `json:"nom"`
	Numero  string `json:"numero"`
	Mail    string `json:"mail"`
	Adresse string `json:"adresse"`
}

var contacts = []Contact{}

func contactsHandler(w http.ResponseWriter, r *http.Request) {

	fmt.Println("➡️ CONTACTS REQUEST:", r.Method)

	// POST
	if r.Method == "POST" {
		var c Contact
		json.NewDecoder(r.Body).Decode(&c)

		contacts = append(contacts, c)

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