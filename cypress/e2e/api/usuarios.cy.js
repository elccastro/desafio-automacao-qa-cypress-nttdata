const { cadastrarUsuario } = require("../../support/api");

describe("API - Usuários", () => {
  it("API-001 - Deve cadastrar um usuário com sucesso", () => {
    const usuario = {
      nome: "Usuario Teste QA",
      email: `qa_${Date.now()}@teste.com`,
      password: "Teste123",
      administrador: "false",
    };

    cadastrarUsuario(usuario).then((response) => {
      expect(response.status).to.equal(201);
      expect(response.body.message).to.equal("Cadastro realizado com sucesso");
      expect(response.body._id).to.be.a("string").and.not.be.empty;
    });
  });
});
