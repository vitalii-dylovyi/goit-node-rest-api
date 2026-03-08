import { Contact } from '../db/sequelize.js';

async function listContacts() {
  const contacts = await Contact.findAll({
    order: [['id', 'ASC']],
  });
  return contacts;
}

async function getContactById(contactId) {
  const contact = await Contact.findByPk(contactId);
  return contact ?? null;
}

async function removeContact(contactId) {
  const contact = await Contact.findByPk(contactId);
  if (!contact) return null;
  await contact.destroy();
  return contact;
}

async function addContact(name, email, phone) {
  const contact = await Contact.create({ name, email, phone });
  return contact;
}

async function updateContact(contactId, updateData) {
  const contact = await Contact.findByPk(contactId);
  if (!contact) return null;
  await contact.update(updateData);
  return contact;
}

async function updateStatusContact(contactId, body) {
  const contact = await Contact.findByPk(contactId);
  if (!contact) return null;
  await contact.update(body);
  return contact;
}

export default {
  listContacts,
  getContactById,
  removeContact,
  addContact,
  updateContact,
  updateStatusContact,
};
