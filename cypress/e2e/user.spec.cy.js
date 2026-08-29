import userData from '../fixtures/userData.json'
import LoginPage from '../pages/loginPage.js'
import DashboardPage from '../pages/dashboardPage.js'
import UpdateInfoPage from '../pages/updateInfo.js'
import MenuPage from '../pages/menuPage.js'

const loginPage = new LoginPage()
const dashboardPage = new DashboardPage()
const updateInfoPage = new UpdateInfoPage()
const menu = new MenuPage()


describe('Orange HRM Tests', () => {

   it('User Info Update', () => {
    loginPage.acessLoginPage(),
    loginPage.loginWithAnyUser(userData.userSuccess.username, userData.userSuccess.password)
    dashboardPage.confirmDashboardPage( {force: true})
    updateInfoPage.updateInfo(userData.userInfo.firstName, userData.userInfo.middleName, userData.userInfo.lastName, userData.userInfo.employeeId, userData.userInfo.otherId, userData.userInfo.driversLicense, userData.userInfo.dlExpirationDate)
    menu.testMenu();
  })



  it('Login - Fail', () => {
    loginPage.acessLoginPage()
    loginPage.loginWithAnyUser(userData.userFail.username, userData.userFail.password),
    loginPage.checkInvalidAccess()
  })
})