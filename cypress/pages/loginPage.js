class LoginPage {

    selectorsList(){
     const selectors = {
         usernameField: "[name='username']",
         passwordField: "[name='password']",
         loginButton: '.oxd-button',
         wrongCredentialAlert: "[role='alert']",
}

        return selectors
    }

    acessLoginPage() {
        cy.visit('/auth/login')
    }

    loginWithAnyUser(username, password) {
        cy.get(this.selectorsList().usernameField).type(username)
        cy.get(this.selectorsList().passwordField).type(password)
        cy.get(this.selectorsList().loginButton).click()
    }

    checkInvalidAccess() {
        cy.get(this.selectorsList().wrongCredentialAlert)
    }
}

export default LoginPage