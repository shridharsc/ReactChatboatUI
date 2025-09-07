
// src/main.jsx
// import { useState, useEffect } from 'react';
// import ReactDOM from 'react-dom/client';
// import React from 'react';
// import { keycloak, initKeycloak } from './keyclock';
// import { BrowserRouter } from 'react-router-dom';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import App from './App';

// const Root = () => {
//   const [keycloakReady, setKeycloakReady] = useState(false);

//   useEffect(() => {
//     initKeycloak()
//       .then(() => setKeycloakReady(true))
//       .catch(err => console.error('Keycloak Init Error:', err));
//   }, []);

//   if (!keycloakReady) return <div>Loading...</div>;
//   console.log('Rendering App now...');
//   return <App />;
// };

// const root = ReactDOM.createRoot(document.getElementById('root')!);
// root.render(
//   <React.StrictMode>
//     <BrowserRouter>
//       <Root /> 
//     </BrowserRouter>
//   </React.StrictMode>
// );

// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

// Get the root container
const container = document.getElementById('root');

if (!container) {
  throw new Error("Root container not found. Make sure there is a div with id='root' in your index.html.");
}

const root = ReactDOM.createRoot(container);

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);



