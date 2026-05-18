describe('Form Test', () => {

  it('Search Form Example', () => {
    cy.visit('https://the-internet.herokuapp.com/login')

    cy.get('#username').type('tomsmith')
    cy.get('#password').type('SuperSecretPassword!')
    cy.get('.radius').click()

    cy.get('#flash')
      .should('be.visible')
  })

})