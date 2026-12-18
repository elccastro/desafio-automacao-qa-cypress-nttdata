class ListaDeComprasPage {
  validarPagina() {
    cy.contains("h1", "Lista de Compras").should("be.visible");
  }

  validarProdutoAdicionado() {
    cy.get('[data-testid="shopping-cart-product-name"]').should("be.visible");

    cy.get('[data-testid="shopping-cart-product-quantity"]')
      .should("be.visible")
      .and("contain", "Total:");
  }
}

module.exports = new ListaDeComprasPage();
