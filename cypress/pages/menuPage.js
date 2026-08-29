class MenuPage {
selectorsList() {   
    const selectors = { 
        AdminButton: '[href="/web/index.php/admin/viewAdminModule"]',
        PimButton: '[href="/web/index.php/pim/viewPimModule"]',
        LeaveButton: '[href="/web/index.php/leave/viewLeaveModule"]',
        TimeButton: '[href="/web/index.php/time/viewTimeModule"]',
        RecruitmentButton: '[href="/web/index.php/recruitment/viewRecruitmentModule"]',     
        myInfoButton: '[href="/web/index.php/pim/viewMyDetails"]',
        PerformanceButton: '[href="/web/index.php/performance/viewPerformanceModule"]',
        DashboardButton: '[href="/web/index.php/dashboard/index"]',
        DirectoryButton: '[href="/web/index.php/directory/viewDirectory"]',
        MaintenanceButton: '[href="/web/index.php/maintenance/viewMaintenanceModule"]',
        ClaimButton: '[href="/web/index.php/claim/viewClaimModule"]',
        BuzzButton: '[href="/web/index.php/buzz/viewBuzz"]',
    }
    return selectors
} testMenu() {
    cy.get(this.selectorsList().AdminButton).click(),
    cy.location('pathname').should('equal', '/web/index.php/admin/viewSystemUsers')
    cy.get(this.selectorsList().PimButton).click(),
    cy.location('pathname').should('equal', '/web/index.php/pim/viewEmployeeList')
    cy.get(this.selectorsList().LeaveButton).click(),
    cy.location('pathname').should('equal', '/web/index.php/leave/viewLeaveList')
    cy.get(this.selectorsList().TimeButton).click(),
    cy.location('pathname').should('equal', '/web/index.php/time/viewEmployeeTimesheet')
    cy.get(this.selectorsList().RecruitmentButton).click(),
    cy.location('pathname').should('equal', '/web/index.php/recruitment/viewCandidates')
    cy.get(this.selectorsList().myInfoButton).click(),
    cy.location('pathname').should('equal', '/web/index.php/pim/viewPersonalDetails/empNumber/7')
    cy.get(this.selectorsList().PerformanceButton).click(),
    cy.location('pathname').should('equal', '/web/index.php/performance/searchEvaluatePerformanceReview')
    cy.get(this.selectorsList().DashboardButton).click(),
    cy.location('pathname').should('equal', '/web/index.php/dashboard/index')
    cy.get(this.selectorsList().DirectoryButton).click(),
    cy.location('pathname').should('equal', '/web/index.php/directory/viewDirectory')
    cy.get(this.selectorsList().MaintenanceButton).click(),
    cy.location('pathname').should('equal', '/web/index.php/maintenance/purgeEmployee')
    cy.visit('/admin/viewSystemUsers')
    cy.get(this.selectorsList().ClaimButton).click(),
    cy.location('pathname').should('equal', '/web/index.php/claim/viewAssignClaim')
    cy.get(this.selectorsList().BuzzButton).click(),
    cy.location('pathname').should('equal', '/web/index.php/buzz/viewBuzz')
}
}

export default MenuPage
