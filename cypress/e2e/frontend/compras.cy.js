const loginPage = require("../../pages/LoginPage");
const homePage = require("../../pages/HomePage");
const listaDeComprasPage = require("../../pages/ListaDeComprasPage");

describe("Frontend - Lista de Compras", () => {
  beforeEach(() => {
    cy.fixture("usuarios").as("usuarios");
  });

  it("E2E-003 - Deve adicionar um produto à lista de compras", function () {
    loginPage.realizarLogin(
      this.usuarios.usuarioPadraoValido.email,
      this.usuarios.usuarioPadraoValido.password,
    );

    cy.url().should("include", "/home");

    homePage.adicionarPrimeiroProdutoALista();

    listaDeComprasPage.validarPagina();
    listaDeComprasPage.validarProdutoAdicionado();
  });
});
