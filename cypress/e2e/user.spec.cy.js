import userData from '../fixtures/userData.json'
import LoginPage from '../pages/loginPage.js'
import DashboardPage from '../pages/dashboardPage.js'
import UpdateInfoPage from '../pages/updateInfo.js'

const loginPage = new LoginPage()
const dashboardPage = new DashboardPage()
const updateInfoPage = new UpdateInfoPage()


describe('Orange HRM Tests', () => {

   it.only('User Info Update', () => {
    loginPage.acessLoginPage(),
    loginPage.loginWithUser(userData.userSuccess.username, userData.userSuccess.password),
    dashboardPage.confirmDashboardPage(),
    updateInfoPage.updateInfo(userData.userInfo.firstName, userData.userInfo.middleName, userData.userInfo.lastName, userData.userInfo.employeeId, userData.userInfo.otherId, userData.userInfo.driversLicense, userData.userInfo.dlExpirationDate)
    
  })



  it('Login - Fail', () => {
    cy.visit('/auth/login')
    cy.get(selectorsList.usernameField).type(userData.userFail.username)
    cy.get(selectorsList.passwordField).type(userData.userFail.password)
    cy.get(selectorsList.loginButton).click()
    cy.get(selectorsList.wrongCredentialAlert)
  })
})