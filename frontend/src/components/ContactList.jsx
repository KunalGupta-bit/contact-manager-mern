import API from "../services/api";

const ContactList = ({ contacts, setContacts, setSelectedContact }) => {
  const deleteContact = async (id) => {
    if (!window.confirm("Delete this contact?")) return;

    await API.delete(`/contacts/${id}`);
    setContacts((prev) => prev.filter((c) => c._id !== id));
  };

  if (contacts.length === 0) {
    return (
      <div className="text-center text-gray-500 py-12">
        No contacts found 🔍
      </div>
    );
  }

  return (
    <ul className="grid sm:grid-cols-2 gap-6">
      {contacts.map((contact) => (
        <li
          key={contact._id}
          className="relative p-5 bg-white rounded-2xl shadow-md hover:shadow-xl transition"
        >
          <h3 className="text-lg font-semibold">{contact.name}</h3>

          <p className="text-sm text-gray-600 mt-1">📧 {contact.email}</p>
          <p className="text-sm text-gray-600">📞 {contact.phone}</p>

          <div className="flex gap-3 mt-4">
            <button
              onClick={() => setSelectedContact(contact)}
              className="flex-1 py-2 rounded-lg text-blue-600 border hover:bg-blue-50 transition"
            >
              ✏️ Edit
            </button>

            <button
              onClick={() => deleteContact(contact._id)}
              className="flex-1 py-2 rounded-lg text-red-600 border hover:bg-red-50 transition"
            >
              🗑 Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default ContactList;
