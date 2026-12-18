const {
  apiUrl,
  cadastrarUsuario,
  realizarLogin,
} = require("../../support/api");

describe("API - Carrinhos", () => {
  it("API-003 - Não deve cadastrar carrinho com produto inexistente", () => {
    const email = `usuario_${Date.now()}@teste.com`;
    const senha = "Teste123";

    const usuario = {
      nome: "Usuario QA",
      email,
      password: senha,
      administrador: "false",
    };

    cadastrarUsuario(usuario).then((userResponse) => {
      expect(userResponse.status).to.equal(201);

      realizarLogin(email, senha).then((token) => {
        cy.request({
          method: "POST",
          url: `${apiUrl}/carrinhos`,
          headers: {
            Authorization: token,
          },
          failOnStatusCode: false,
          body: {
            produtos: [
              {
                idProduto: "produto_inexistente_123",
                quantidade: 1,
              },
            ],
          },
        }).then((response) => {
          expect(response.status).to.equal(400);
          expect(response.body.message).to.contain("Produto não encontrado");
        });
      });
    });
  });
});
