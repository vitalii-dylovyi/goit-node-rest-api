import { readFile, writeFile } from 'fs/promises';
import { join } from 'path';
import { randomBytes } from 'crypto';

const contactsPath = join(__dirname, '..', 'db', 'contacts.json');

async function listContacts() {
  const data = await readFile(contactsPath, 'utf-8');
  return JSON.parse(data);
}

async function getContactById(contactId) {
  const contacts = await listContacts();
  return contacts.find((contact) => contact.id === contactId) ?? null;
}

async function removeContact(contactId) {
  const contacts = await listContacts();
  const index = contacts.findIndex((contact) => contact.id === contactId);
  if (index === -1) return null;
  const [removed] = contacts.splice(index, 1);
  await writeFile(contactsPath, JSON.stringify(contacts, null, 0));
  return removed;
}

async function addContact(name, email, phone) {
  const contacts = await listContacts();
  const id = randomBytes(12).toString('base64url').slice(0, 21);
  const newContact = { id, name, email, phone };
  contacts.push(newContact);
  await writeFile(contactsPath, JSON.stringify(contacts, null, 0));
  return newContact;
}

async function updateContact(contactId, updateData) {
  const contacts = await listContacts();
  const index = contacts.findIndex((contact) => contact.id === contactId);
  if (index === -1) return null;
  contacts[index] = { ...contacts[index], ...updateData };
  await writeFile(contactsPath, JSON.stringify(contacts, null, 0));
  return contacts[index];
}

export default {
  listContacts,
  getContactById,
  removeContact,
  addContact,
  updateContact,
};
