import React from 'react';

function ContactList({ contacts, selectedContact, onSelectContact }) {
  if (contacts.length === 0) {
    return <p style={{ color: '#888' }}>не нашлись</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {contacts.map((contact) => {
        const isSelected = selectedContact?.id === contact.id;

        return (
          <li
            key={contact.id}
            onClick={() => onSelectContact(contact)}
            style={{
              padding: '12px 15px',
              marginBottom: '8px',
              borderRadius: '6px',
              cursor: 'pointer',
              backgroundColor: isSelected ? '#007bff' : '#f8f9fa',
              color: isSelected ? '#fff' : '#333',
              fontWeight: isSelected ? 'bold' : 'normal',
              transition: 'all 0.2s ease'
            }}
          >
            {contact.name}
          </li>
        );
      })}
    </ul>
  );
}

export default ContactList;