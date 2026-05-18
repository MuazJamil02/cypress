describe('Custom Command Test', () => {

  it('Login Using Custom Command', () => {

    cy.visit('https://www.saucedemo.com')

    cy.login()

    cy.url().should('include', '/inventory.html')

  })

})