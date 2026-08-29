class DashboardPage {
    selectorsList() {
        const selectors = {
            sectionTitleTopBar: '.oxd-topbar-header-title',
            dashboardGrid: '.orangehrm-dashboard-grid',
        }
        return selectors
    }
        confirmDashboardPage () {
            cy.get(this.selectorsList().sectionTitleTopBar).should('contain.text', 'Dashboard')
            cy.location('pathname').should('equal', '/web/index.php/dashboard/index')
            cy.get(this.selectorsList().dashboardGrid)
        }
    }


export default DashboardPage