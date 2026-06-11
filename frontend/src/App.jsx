import { Routes, Route } from "react-router-dom";

import Layout from "./layout/Layout";
import ContactList from "./pages/ContactList";
import ContactForm from "./pages/ContactForm";
import Groups from "./pages/Groups";

function App() {
  return (
    <Routes>

      {/* Layout GLOBAL */}
      <Route path="/" element={<Layout />}>

        <Route index element={<ContactList />} />
        <Route path="contacts" element={<ContactList />} />
        <Route path="add-contact" element={<ContactForm />} />
        <Route path="groups" element={<Groups />} />

      </Route>

    </Routes>
  );
}

export default App;