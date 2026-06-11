package main

import (
	"fmt"
	"net/http"
	"strings"
)

func getID(path string) int {
	parts := strings.Split(path, "/")

	var id int

	fmt.Sscanf(parts[len(parts)-1], "%d", &id)

	return id
}

func homeHandler(w http.ResponseWriter, r *http.Request) {
	fmt.Println("🏠 Home hit")
	fmt.Fprintln(w, "API GO fonctionne 🚀")
}

func main() {

	http.Handle("/", enableCORS(http.HandlerFunc(homeHandler)))

	http.Handle("/contacts",
		enableCORS(http.HandlerFunc(contactsHandler)),
	)

	http.Handle("/groups",
		enableCORS(http.HandlerFunc(groupsHandler)),
	)

	http.Handle("/groups/",
		enableCORS(http.HandlerFunc(groupsHandler)),
	)

	fmt.Println("🚀 Serveur lancé sur http://localhost:8080")

	http.ListenAndServe(":8080", nil)
}