describe('Navigation Tests', () => {

  beforeEach(() => {
    cy.visit('https://www.saucedemo.com')

    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
  })

  it('Open Product Page', () => {
    cy.get('.inventory_item_name')
      .first()
      .click()

    cy.url().should('include', 'inventory-item')
  })

  it('Visit Two Pages', () => {
    cy.get('.inventory_item_name')
      .first()
      .click()

    cy.contains('Back to products')
      .click()

    cy.get('.title')
      .should('have.text', 'Products')
  })

})