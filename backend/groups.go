package main
import (
	"fmt"
	"net/http"
	"encoding/json"
)
type Group struct {
	ID      int      `json:"id"`
	Name    string   `json:"name"`
	Members []string `json:"members"`
}

var groups = []Group{}
var groupID = 1

func groupsHandler(w http.ResponseWriter, r *http.Request) {

	fmt.Println("➡️ GROUPS REQUEST:", r.Method, r.URL.Path)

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

				fmt.Println("🗑 Groupe supprimé ID :", id)

				w.WriteHeader(http.StatusNoContent)

				return
			}
		}
	}

	http.Error(w, "Méthode non autorisée", http.StatusMethodNotAllowed)
}