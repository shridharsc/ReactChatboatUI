// src/keycloak.js
import Keycloak from 'keycloak-js';

const keycloak = new Keycloak({
  url: 'http://localhost:9080',
  realm: 'AI',
  clientId: 'react',
});

const initKeycloak = () =>
  new Promise((resolve, reject) => {
    keycloak.init({
      onLoad: 'login-required',
      checkLoginIframe: false,
    }).then((authenticated) => {
      if (authenticated) {
        resolve(keycloak);
      } else {
        reject('Not authenticated');
      }
    }).catch(reject);
  });

const logout = () =>{
  keycloak.logout()
}

export { keycloak, initKeycloak,logout };
