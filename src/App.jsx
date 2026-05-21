import { Routes, Route } from "react-router-dom";
import ContactForm from "./ContactForm";
import ContactList from "./ContactList";
import Titre from "./Titre";
function App() {
    return (
      <Routes>

        <Route path="/" element={<ContactForm />} />

        <Route path="/contacts" element={<ContactList />} />

    </Routes>
    );
}

export default App;