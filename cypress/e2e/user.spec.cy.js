import userData from '../fixtures/userData.json'

describe('Orange HRM Tests', () => {

  const  selectorsList = {
    usernameField: "[name='username']",
    passwordField: "[name='password']",
    loginButton: '.oxd-button',
    sectionTitleTopBar: '.oxd-topbar-header-title',
    dashboardGrid: '.orangehrm-dashboard-grid',
    wrongCredentialAlert: "[role='alert']",
    myInfoButton: '[href="/web/index.php/pim/viewMyDetails"]',
    firstNameField: "[name='firstName']",
    middleNameField: "[name='middleName']",
    lastNameField: "[name='lastName']",
    employeeIdField: ".oxd-input--active",
    otherIdField: ".oxd-input--active",
    driversLicenseField: ".oxd-input--active",
    dlExpirationDateField: ".oxd-input--active",
    dateCloseButton: ".--close",
    saveButton: ".oxd-button--medium"
  }

  it.only('User Info Update', () => {
    cy.visit('/auth/login')
    cy.get(selectorsList.usernameField).type(userData.userSuccess.username)
    cy.get(selectorsList.passwordField).type(userData.userSuccess.password)
    cy.get(selectorsList.loginButton).click()
    cy.location('pathname').should('equal', '/web/index.php/dashboard/index')
    cy.get(selectorsList.dashboardGrid)
    cy.get(selectorsList.myInfoButton).click()
    cy.get(selectorsList.firstNameField).clear().type("Nome"),
    cy.get(selectorsList.middleNameField).clear().type("Sem nome do meio"),
    cy.get(selectorsList.lastNameField).clear().type("Sobrenome"),
    cy.get(selectorsList.employeeIdField).eq(3).clear().type("123456789"),
    cy.get(selectorsList.otherIdField).eq(4).clear().type("987654321"),
    cy.get(selectorsList.driversLicenseField).eq(5).clear().type("38518969939"),
    cy.get(selectorsList.dlExpirationDateField).eq(6).clear().type("2023-12-31"),
    cy.get(selectorsList.dateCloseButton).click(),
    cy.get(selectorsList.saveButton).eq(0).click()
  })



  it('Login - Fail', () => {
    cy.visit('/auth/login')
    cy.get(selectorsList.usernameField).type(userData.userFail.username)
    cy.get(selectorsList.passwordField).type(userData.userFail.password)
    cy.get(selectorsList.loginButton).click()
    cy.get(selectorsList.wrongCredentialAlert)
  })
})