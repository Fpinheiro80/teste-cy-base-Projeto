/// <reference types="cypress" />

describe('Login no hub de leitura', () => {

    beforeEach(() => {
        cy.visit('login.html')
        cy.setCookie('jwt_education_shown', 'true')
    });

    it('Deve fazer login com sucesso com usuário comum - sem app actions', () => {
        cy.login('usuario@teste.com', 'user123')
        cy.get('h4').should('contain', 'Olá')
    })


    it('Deve fazer login com sucesso com usuario comu - via api', () => {
        cy.request({
            method: 'POST',
            url: 'api/login',
            body: {
                "email": "usuario@teste.com",
                "password": "user123"
            }
        }).then((response) => {
            expect(response.status).to.equal(200)
            //Criar o estado da aplicação 
            window.localStorage.setItem('authToken', response.body.token)
            window.localStorage.setItem('isAdmin', false)
            window.localStorage.setItem('userId', response.body.id)
            window.localStorage.setItem('userName', response.body.name)
            cy.visit('dashboard.html')
            cy.get('h4').should('contain', 'Olá')
        })
    });


    it('Deve fazer login com sucesso com usuário comum - setando o token', () => {
        let token = "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJ1c3VhcmlvQHRlc3RlLmNvbSIsImlzQWRtaW4iOmZhbHNlLCJpYXQiOjE3OTc0NjM5MDIsImV4cCI6MTc5NzQ5MjcwMn0.EL6GA5pmxGNa9Msk7Tym-pZCRWaLWlxsY0CzvvcRkTk"
        window.localStorage.setItem('authToken',token )
        cy.visit('dashboard.html')
        cy.get('h4').should('contain', 'Olá')

    });


    it('Deve fazer login com sucesso com usuário admin - usando comando customizado', () => {
        cy.login(Cypress.env('ADMIN_EMAIL'), Cypress.env('ADMIN_SENHA'))
        cy.get('h1').should('contain', 'Painel Administrativo')
    })

}) 