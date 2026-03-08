import { Contact } from '../db/sequelize.js';

async function listContacts(ownerId) {
  const contacts = await Contact.findAll({
    where: { ownerId },
    order: [['id', 'ASC']],
  });
  return contacts;
}

async function getContactById(contactId, ownerId) {
  const contact = await Contact.findOne({
    where: { id: contactId, ownerId },
  });
  return contact ?? null;
}

async function removeContact(contactId, ownerId) {
  const contact = await Contact.findOne({
    where: { id: contactId, ownerId },
  });
  if (!contact) return null;
  await contact.destroy();
  return contact;
}

async function addContact(name, email, phone, ownerId) {
  const contact = await Contact.create({ name, email, phone, ownerId });
  return contact;
}

async function updateContact(contactId, updateData, ownerId) {
  const contact = await Contact.findOne({
    where: { id: contactId, ownerId },
  });
  if (!contact) return null;
  await contact.update(updateData);
  return contact;
}

async function updateStatusContact(contactId, body, ownerId) {
  const contact = await Contact.findOne({
    where: { id: contactId, ownerId },
  });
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
