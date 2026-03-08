import contactsService from '../services/contactsServices.js';

export const getAllContacts = async (req, res) => {
  const contacts = await contactsService.listContacts(req.user.id);
  res.status(200).json(contacts);
};

export const getOneContact = async (req, res) => {
  const { id } = req.params;
  const contact = await contactsService.getContactById(id, req.user.id);
  if (!contact) {
    return res.status(404).json({ message: 'Not found' });
  }
  res.status(200).json(contact);
};

export const deleteContact = async (req, res) => {
  const { id } = req.params;
  const removed = await contactsService.removeContact(id, req.user.id);
  if (!removed) {
    return res.status(404).json({ message: 'Not found' });
  }
  res.status(200).json(removed);
};

export const createContact = async (req, res) => {
  const { name, email, phone } = req.body;
  const newContact = await contactsService.addContact(
    name,
    email,
    phone,
    req.user.id
  );
  res.status(201).json(newContact);
};

export const updateContact = async (req, res) => {
  const { id } = req.params;
  const updated = await contactsService.updateContact(
    id,
    req.body,
    req.user.id
  );
  if (!updated) {
    return res.status(404).json({ message: 'Not found' });
  }
  res.status(200).json(updated);
};

export const updateStatusContact = async (req, res) => {
  const { contactId } = req.params;
  const updated = await contactsService.updateStatusContact(
    contactId,
    req.body,
    req.user.id
  );
  if (!updated) {
    return res.status(404).json({ message: 'Not found' });
  }
  res.status(200).json(updated);
};
