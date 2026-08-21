import React, { useState } from 'react';
import SearchInput from './SearchInput';
import ContactList from './ContactList';
import ContactDetails from './ContactDetails';

const INITIAL_CONTACTS = [
  { id: 1, name: 'Chiguk', phone: '999220033086', email: 'Chiguk@mail.com' },
  { id: 2, name: 'Chika', phone: '999220033086', email: 'Cgika@mail.com' },
  { id: 3, name: 'Chinka', phone: '999220033086', email: 'Chinka@mail.com' },
];

export default function App() {
  const [contacts] = useState(INITIAL_CONTACTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedContact, setSelectedContact] = useState(null);

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '700px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>Мини-справочник</h1>
      
      {}
      <SearchInput searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div>
          <ContactList
            contacts={filteredContacts}
            selectedContact={selectedContact}
            onSelectContact={setSelectedContact}
          />
        </div>
        <div>
          <ContactDetails contact={selectedContact} />
        </div>
      </div>
    </div>
  );
}