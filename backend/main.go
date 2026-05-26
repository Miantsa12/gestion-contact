package main

import (
	"encoding/json"
	"fmt"
	"net/http"
)

type Contact struct {
	Nom     string `json:"nom"`
	Numero  string `json:"numero"`
	Mail    string `json:"mail"`
	Adresse string `json:"adresse"`
}

var contacts = []Contact{}

func contactsHandler(w http.ResponseWriter, r *http.Request) {

	// CORS
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")

	// OPTIONS
	if r.Method == "OPTIONS" {
		return
	}

	// POST
	if r.Method == "POST" {

		var nouveauContact Contact

		err := json.NewDecoder(r.Body).Decode(&nouveauContact)

		if err != nil {

			http.Error(w, "JSON invalide", http.StatusBadRequest)

			return
		}

		contacts = append(contacts, nouveauContact)

		fmt.Println("Contact ajouté :", nouveauContact)

		w.WriteHeader(http.StatusCreated)

		json.NewEncoder(w).Encode(nouveauContact)

		return
	}

	// GET
	if r.Method == "GET" {

		w.Header().Set("Content-Type", "application/json")

		json.NewEncoder(w).Encode(contacts)

		return
	}

	http.Error(w, "Méthode non autorisée", http.StatusMethodNotAllowed)
}

func homeHandler(w http.ResponseWriter, r *http.Request) {

	fmt.Fprintln(w, "API GO fonctionne")
}

func main() {

	http.HandleFunc("/", homeHandler)

	http.HandleFunc("/contacts", contactsHandler)

	fmt.Println("Serveur lancé sur http://localhost:8080")

	err := http.ListenAndServe(":8080", nil)

	if err != nil {
		fmt.Println("Erreur serveur :", err)
	}
}