const loginPage = require("../../pages/LoginPage");

describe("Frontend - Login", () => {
  beforeEach(() => {
    cy.fixture("usuarios").as("usuarios");
  });

  it("E2E-001 - Deve realizar login com credenciais válidas", function () {
    loginPage.realizarLogin(
      this.usuarios.usuarioAdminValido.email,
      this.usuarios.usuarioAdminValido.password,
    );

    cy.url().should("include", "/home");
  });

  it("E2E-002 - Não deve realizar login com senha inválida", function () {
    loginPage.realizarLogin(
      this.usuarios.usuarioInvalido.email,
      this.usuarios.usuarioInvalido.password,
    );

    cy.contains("Email e/ou senha inválidos").should("be.visible");
  });
});
