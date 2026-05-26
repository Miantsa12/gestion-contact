import { Routes, Route } from "react-router-dom";
import ContactForm from "./pages/ContactForm";
import ContactList from "./pages/ContactList";
import Navbar from "./components/Navbar";

function App() {

  return (

    <div>

      <Navbar />

      <Routes>

        <Route path="/" element={<ContactForm />} />

        <Route path="/contacts" element={<ContactList />} />

      </Routes>

    </div>

  );
}

export default App;