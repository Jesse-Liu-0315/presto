// Write a test for the "happy path" of an admin that is described as:
/* eslint-disable no-undef */
// Registers successfully
// Creates a new presentation successfully
// Updates the thumbnail and name of the presentation successfully
// Delete a presentation successfully
// Add some slides in a slideshow deck successfully
// Switch between slides successfully
// Logs out of the application successfully
// Logs back into the application successfully

describe('Admin happy path', () => {
  // Before each test we need to restore localStorage
  beforeEach(() => {
    cy.restoreLocalStorage()
  })
  // After each test we save localStorage
  afterEach(() => {
    cy.saveLocalStorage()
  })
  // visit the login page
  it('should visit the login page', () => {
    cy.visit('http://localhost:3000/login')
    cy.url().should('include', 'login')
    cy.get('h1').contains('Login')
    cy.get('input').should('exist')
    cy.get('button').contains('Login')
    cy.get('div').contains('Do not have an account?')
  })
  // register successfully
  it('should register successfully', () => {
    cy.visit('http://localhost:3000/register')
    cy.url().should('include', 'register')
    cy.get('h1').contains('Register')
    cy.get('input').should('exist')
    cy.get('button').contains('Register')
    cy.get('div').contains('Have an account?')
    cy.get('input#name').type('admin')
    cy.get('input#email').type('admin@gmail.com')
    cy.get('input#password').type('123456')
    cy.get('input#confirm-password').type('123456')
    cy.get('button').contains('Register').click()
    cy.url().should('include', 'dashboard')
  })
  // visit the dashboard page and log out
  it('should visit the dashboard page', () => {
    cy.visit('http://localhost:3000/dashboard')
    cy.url().should('include', 'dashboard')
    cy.get('button').contains('Logout').click()
    cy.url().should('include', 'login')
  })
  // log back in
  it('should log back in', () => {
    cy.visit('http://localhost:3000/login')
    cy.url().should('include', 'login')
    cy.get('input#email').type('admin@gmail.com')
    cy.get('input#password').type('123456')
    cy.get('button').contains('Login').click()
    cy.url().should('include', 'dashboard')
  })
  // visit the dashboard page and create a new presentation
  it('should create a new presentation', () => {
    cy.visit('http://localhost:3000/dashboard')
    cy.url().should('include', 'dashboard')
    cy.get('button').contains('New presentation').click()
    cy.get('input#title').type('test')
    cy.get('button').contains('OK').click()
    cy.url().should('include', 'presentation')
  })
})
