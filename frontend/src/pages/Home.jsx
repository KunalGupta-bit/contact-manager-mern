import { useEffect, useState } from "react";
import ContactForm from "../components/ContactForm";
import ContactList from "../components/ContactList";
import API from "../services/api";

const Home = () => {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedContact, setSelectedContact] = useState(null);

  const fetchContacts = async () => {
    try {
      const res = await API.get("/contacts");
      setContacts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const filteredContacts = contacts.filter((contact) =>
    `${contact.name} ${contact.email} ${contact.phone}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-purple-100">
      {/* Header / Hero */}
      <header className="sticky top-0 z-20 backdrop-blur-xl bg-white/70 border-b">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h1 className="text-2xl font-extrabold text-gray-800 tracking-tight">
            📇 Contact Manager
          </h1>

          <input
            type="text"
            placeholder="Search contacts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-64 px-4 py-2 rounded-xl border focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <span className="text-sm text-gray-500">
            {contacts.length} Contacts
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-10 grid lg:grid-cols-3 gap-10">
        {/* Form Section */}
        <section className="lg:col-span-1">
          <ContactForm
            contacts={contacts}
            setContacts={setContacts}
            selectedContact={selectedContact}
            setSelectedContact={setSelectedContact}
          />
        </section>

        {/* List Section */}
        <section className="lg:col-span-2">
          <ContactList
            contacts={filteredContacts}
            setContacts={setContacts}
            setSelectedContact={setSelectedContact}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 text-sm text-gray-400">
        Built with ❤️ using React & Tailwind
      </footer>
    </div>
  );
};

export default Home;
