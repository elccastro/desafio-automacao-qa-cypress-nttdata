const {
  apiUrl,
  cadastrarUsuario,
  realizarLogin,
} = require("../../support/api");

describe("API - Produtos", () => {
  it("API-002 - Deve cadastrar um produto com autenticação", () => {
    const email = `admin_${Date.now()}@teste.com`;
    const senha = "Teste123";

    const administrador = {
      nome: "Administrador QA",
      email,
      password: senha,
      administrador: "true",
    };

    cadastrarUsuario(administrador).then((userResponse) => {
      expect(userResponse.status).to.equal(201);

      realizarLogin(email, senha).then((token) => {
        cy.request({
          method: "POST",
          url: `${apiUrl}/produtos`,
          headers: {
            Authorization: token,
          },
          body: {
            nome: `Produto QA ${Date.now()}`,
            preco: 150,
            descricao: "Produto criado por teste automatizado",
            quantidade: 10,
          },
        }).then((response) => {
          expect(response.status).to.equal(201);
          expect(response.body.message).to.equal(
            "Cadastro realizado com sucesso",
          );
          expect(response.body._id).to.be.a("string").and.not.be.empty;
        });
      });
    });
  });
});
