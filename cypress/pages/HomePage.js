class HomePage {
  adicionarPrimeiroProdutoALista() {
    cy.get('[data-testid="adicionarNaLista"]')
      .first()
      .should("be.visible")
      .click();
  }
}

module.exports = new HomePage();
