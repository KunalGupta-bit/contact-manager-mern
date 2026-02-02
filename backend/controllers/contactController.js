const Contact = require("../models/contact");

const getContacts = async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });
  res.status(200).json(contacts);
};

const createContact = async (req, res) =>{
    const {name, email, phone} = req.body;

    if(!name){
        return res.status(400).json({message: "Name is Required"});
    }

    const contact = await Contact.create({name, email, phone});
    res.status(201).json(contact);
};

const updateContact = async (req, res)=>{
    const updated = Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );

    res.status(200).json(updateContact);
}

const deleteContact = async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.status(200).json({ message: "Contact deleted" });
};

module.exports = {
  getContacts,
  createContact,
  updateContact,
  deleteContact,
};