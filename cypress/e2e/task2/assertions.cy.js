describe('Assertions Practice', () => {

  beforeEach(() => {
    cy.visit('https://www.saucedemo.com')
  })

  it('Visibility Assertion', () => {
    cy.get('#login-button')
      .should('be.visible')
  })

  it('Text Assertion', () => {
    cy.get('.login_logo')
      .should('have.text', 'Swag Labs')
  })

  it('Attribute Assertion', () => {
    cy.get('#user-name')
      .should('have.attr', 'placeholder')
  })

})