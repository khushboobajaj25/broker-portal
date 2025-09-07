import React, { useState } from 'react';
import Header from './components/Header/Header';
import AdminDashboard from './pages/AdminDashboard';

const clients = ['All Clients', 'Client1', 'Client2']; // Replace with dynamic data if needed

function App() {
  const [selectedClient, setSelectedClient] = useState(clients[0]);
 

  return (
    <>
      <Header
        selectedClient={selectedClient}
        setSelectedClient={setSelectedClient}
        clients={clients}
      />
      <AdminDashboard selectedClient={selectedClient} />
      
    </>
  );
}

export default App;