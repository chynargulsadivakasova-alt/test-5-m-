import React from 'react';

function ContactDetails({ contact }) {
  if (!contact) {
    return (
      <div
        style={{
          padding: '20px',
          border: '2px dashed #ccc',
          borderRadius: '8px',
          textAlign: 'center',
          color: '#777',
        }}
      >
        Выберите контакт для просмотра деталей
      </div>
    );
  }

  return (
    <div
      style={{
        padding: '20px',
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        backgroundColor: '#ffffff',
        boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
      }}
    >
      <h2 style={{ marginTop: 0, color: '#007bff' }}>{contact.name}</h2>
      <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '15px 0' }} />
      <p><strong>Телефон:</strong> {contact.phone}</p>
      <p><strong>Email:</strong> {contact.email}</p>
    </div>
  );
}

export default ContactDetails;