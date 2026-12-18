# Desafio de Automação de Testes - NTT DATA

Projeto de automação de testes de API e frontend utilizando Cypress e JavaScript, desenvolvido como parte do desafio técnico da NTT DATA.

## Tecnologias

- JavaScript
- Node.js
- Cypress

## Pré-requisitos

- Node.js 24 ou superior
- npm

## Instalação

Clone o repositório:

```bash
git clone https://github.com/elccastro/desafio-automacao-qa-cypress-nttdata.git
```

Acesse a pasta do projeto:

```bash
cd desafio-automacao-qa-cypress-nttdata
```

Instale as dependências:

```bash
npm install
```

## Execução dos testes

Executar todos os testes:

```bash
npm test
```

Executar somente os testes de API:

```bash
npm run test:api
```

Executar somente os testes de frontend:

```bash
npm run test:e2e
```

Abrir o Cypress em modo interativo:

```bash
npm run cy:open
```

## Relatórios

Os testes utilizam o Cypress Mochawesome Reporter para gerar relatórios HTML automaticamente.

Após executar os testes:

```bash
npm test
```

## Cenários automatizados

### API

| ID      | Cenário                                              |
| ------- | ---------------------------------------------------- |
| API-001 | Cadastrar um usuário com sucesso                     |
| API-002 | Cadastrar um produto com autenticação                |
| API-003 | Impedir cadastro de carrinho com produto inexistente |

### Frontend

| ID      | Cenário                                 |
| ------- | --------------------------------------- |
| E2E-001 | Realizar login com credenciais válidas  |
| E2E-002 | Impedir login com senha inválida        |
| E2E-003 | Adicionar um produto à lista de compras |

## Estrutura do projeto

```text
cypress/
├── e2e/
│   ├── api/
│   │   ├── carrinhos.cy.js
│   │   ├── produtos.cy.js
│   │   └── usuarios.cy.js
│   └── frontend/
│       ├── compras.cy.js
│       └── login.cy.js
├── fixtures/
│   └── usuarios.json
├── pages/
│   ├── HomePage.js
│   ├── ListaDeComprasPage.js
│   └── LoginPage.js
└── support/
    ├── api.js
    ├── commands.js
    └── e2e.js

.github/
└── workflows/
    └── cypress.yml

cypress.config.js
package.json
package-lock.json
README.md
```

## Integração contínua

O projeto utiliza GitHub Actions para executar automaticamente os testes a cada `push` ou `pull request`.

A execução contempla os cenários de API e frontend.

## Observações

Os testes dependem da disponibilidade dos serviços públicos do ServeRest:

- API: https://serverest.dev
- Frontend: https://front.serverest.dev
