class LoginPage {
  visitar() {
    cy.visit("/login");
  }

  preencherEmail(email) {
    cy.get('[data-testid="email"]').type(email);
  }

  preencherSenha(senha) {
    cy.get('[data-testid="senha"]').type(senha);
  }

  clicarEntrar() {
    cy.get('[data-testid="entrar"]').click();
  }

  realizarLogin(email, senha) {
    this.visitar();
    this.preencherEmail(email);
    this.preencherSenha(senha);
    this.clicarEntrar();
  }
}

module.exports = new LoginPage();
