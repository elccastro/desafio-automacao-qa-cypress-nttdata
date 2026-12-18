const apiUrl = Cypress.expose("apiUrl");

function cadastrarUsuario(usuario) {
  return cy.request({
    method: "POST",
    url: `${apiUrl}/usuarios`,
    body: usuario,
  });
}

function realizarLogin(email, password) {
  return cy
    .request({
      method: "POST",
      url: `${apiUrl}/login`,
      body: {
        email,
        password,
      },
    })
    .then((response) => {
      expect(response.status).to.equal(200);
      expect(response.body.authorization).to.be.a("string").and.not.be.empty;

      return response.body.authorization;
    });
}

module.exports = {
  apiUrl,
  cadastrarUsuario,
  realizarLogin,
};
