describe('beforeEach Hook', () => {

  beforeEach(() => {
    cy.visit('https://www.saucedemo.com')
  })

  it('Test 1', () => {
    cy.get('#login-button')
      .should('be.visible')
  })

  it('Negative Assertion', () => {
    cy.get('.fake-element')
      .should('not.exist')
  })

})