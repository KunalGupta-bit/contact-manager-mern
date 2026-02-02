import { useEffect, useState } from "react";
import API from "../services/api";

const ContactForm = ({
  contacts,
  setContacts,
  selectedContact,
  setSelectedContact,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (selectedContact) {
      setFormData({
        name: selectedContact.name,
        email: selectedContact.email,
        phone: selectedContact.phone,
      });
    }
  }, [selectedContact]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (selectedContact) {
        await API.put(`/contacts/${selectedContact._id}`, formData);

        setContacts(
          contacts.map((c) =>
            c._id === selectedContact._id ? { ...c, ...formData } : c
          )
        );
      } else {
        const res = await API.post("/contacts", formData);
        setContacts([res.data, ...contacts]);
      }

      setSelectedContact(null);
      setFormData({ name: "", email: "", phone: "" });
    } catch (err) {
      alert("Failed to save contact");
    }
  };

  return (
    <div className="relative">
      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-500 to-purple-500 blur opacity-30"></div>

      <div className="relative bg-white p-8 rounded-3xl shadow-2xl">
        <h2 className="text-2xl font-bold mb-6">
          {selectedContact ? "Edit Contact ✨" : "Add Contact"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {["name", "email", "phone"].map((field) => (
            <div key={field} className="relative">
              <input
                name={field}
                value={formData[field]}
                onChange={handleChange}
                required
                placeholder={field}
                className="peer w-full px-4 pt-5 pb-2 border rounded-xl placeholder-transparent focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <label className="absolute left-4 top-2 text-xs text-gray-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-600">
                {field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
            </div>
          ))}

          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-[1.02] transition"
            >
              {selectedContact ? "Update" : "Save"}
            </button>

            {selectedContact && (
              <button
                type="button"
                onClick={() => {
                  setSelectedContact(null);
                  setFormData({ name: "", email: "", phone: "" });
                }}
                className="flex-1 py-3 rounded-xl font-semibold border hover:bg-gray-100 transition"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
