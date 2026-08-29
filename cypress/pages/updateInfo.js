class UpdateInfoPage {
    selectorsList() {
        const selectors = {
            myInfoButton: '[href="/web/index.php/pim/viewMyDetails"]',
            firstNameField: "[name='firstName']",
            middleNameField: "[name='middleName']",
            lastNameField: "[name='lastName']",
            employeeIdField: ".oxd-input--active",
            otherIdField: ".oxd-input--active",
            driversLicenseField: ".oxd-input--active",
            dlExpirationDateField: ".oxd-input--active",
            dateCloseButton: ".--close",
            saveButton: ".oxd-button--medium",
            genericComboBox: ".oxd-select-text--arrow"  
        }

        return selectors

    }

    updateInfo(firstName, middleName, lastName, employeeId, otherId, driversLicense, dlExpirationDate) {
        cy.get(this.selectorsList().myInfoButton).click()
        cy.get(this.selectorsList().firstNameField).clear().type(firstName)
        cy.get(this.selectorsList().middleNameField).clear().type(middleName)
        cy.get(this.selectorsList().lastNameField).clear().type(lastName)
        cy.get(this.selectorsList().employeeIdField).eq(3).clear().type(employeeId)
        cy.get(this.selectorsList().otherIdField).eq(4).clear().type(otherId)
        cy.get(this.selectorsList().driversLicenseField).eq(5).clear().type(driversLicense)
        cy.get(this.selectorsList().dlExpirationDateField).eq(6).clear().type(dlExpirationDate)
        cy.get(this.selectorsList().dateCloseButton).click()
        cy.get(this.selectorsList().genericComboBox).eq(0).click()
        cy.get(':nth-child(27) > span').click()
        cy.get(this.selectorsList().genericComboBox).eq(1).click()
        cy.get(':nth-child(3) > span').click()
        cy.get(this.selectorsList().saveButton).eq(0).click()
    }

}

export default UpdateInfoPage
