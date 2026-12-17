
/// <reference types="cypress" />

describe('Login no hub de leitura', () => {

  beforeEach(() => {
    // o cy.login já faz o visit de login.html
    cy.setCookie('jwt_education_shown', 'true')
  })

  context('Com a API real', () => {
    it('Deve fazer login com sucesso com usuário comum', () => {
      cy.login('usuario@teste.com', 'user123')
      cy.get('h4').should('contain', 'Olá')
    })

    it('Deve fazer login com sucesso com usuário admin', () => {
      cy.login(Cypress.env('ADMIN_EMAIL'), Cypress.env('ADMIN_SENHA'))
      cy.get('h1').should('contain', 'Painel Administrativo')
    })
  })

  context('Com a API simulada (intercept)', () => {
    it('Deve fazer login com sucesso com usuário comum', () => {
      cy.intercept('POST', '**/api/login', {
        statusCode: 200,
        body: { token: 'token123', name: 'Usuário de teste' }
      }).as('loginMock')

      cy.login('usuario@usuario.com', 'testeuser123')

      cy.wait('@loginMock').its('response.statusCode').should('eq', 200)
      cy.get('h4').should('contain', 'Olá')
    })

    it('Deve exibir erro de conexão quando o servidor falha (500)', () => {
      cy.intercept('POST', '**/api/login', { statusCode: 500 }).as('erroServer')

      cy.login('usuario@teste.com', 'user123')

      cy.wait('@erroServer').its('response.statusCode').should('eq', 500)
      cy.get('#alert-container')
        .should('contain', 'Erro de conexão. Tente novamente.')
    })

    it('Deve exibir erro de login quando a requisição é inválida (400)', () => {
      cy.intercept('POST', '**/api/login', {
        statusCode: 400,
        body: { erro: 'erro do cliente' }
      }).as('erroClient')

      cy.login('usuario@teste.com', 'user123')

      cy.wait('@erroClient').its('response.statusCode').should('eq', 400)
      cy.get('#alert-container').should('contain', 'Erro ao fazer login')
    })
  })
})


