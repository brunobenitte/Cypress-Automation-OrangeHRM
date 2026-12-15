# OrangeHRM | Cypress E2E

[English](#english) · [Português](#português)

**JavaScript** · **Cypress 15** · **Chance.js** · **Page Object Model**

## English

Four end-to-end tests exercise authentication, employee profile updates and menu navigation on the [OrangeHRM demo](https://opensource-demo.orangehrmlive.com/web/index.php). The two profile tests use the same page object with different inputs, making it easy to compare a repeatable example with data that changes on each run.

### Test coverage

| Spec | Scenarios | What the test does |
| --- | ---: | --- |
| [login.spec.cy.js](./cypress/e2e/login.spec.cy.js) | 2 | Checks that valid credentials lead to the dashboard and invalid credentials trigger an error. |
| [user.spec.cy.js](./cypress/e2e/user.spec.cy.js) | 1 | Submits fixed profile data, then opens menu items and checks the URL path for each destination. |
| [userchance.spec.cy.js](./cypress/e2e/userchance.spec.cy.js) | 1 | Generates names, identifiers and a license expiration date with Chance.js, then submits the profile form. |

**Coverage limit** — Both profile tests click **Save**. Neither reloads the profile to verify that the changes were stored.

### Run locally

Install Git and Node.js with npm. Use a Node.js version compatible with Cypress 15, such as Node.js 22 LTS.

```bash
git clone https://github.com/brunobenitte/Cypress-Automation-OrangeHRM.git
cd Cypress-Automation-OrangeHRM
npm install
```

| Goal | Command |
| --- | --- |
| Open Cypress and select **E2E Testing** | `npx cypress open` |
| Run all tests headlessly | `npx cypress run` |
| Run only the login tests | `npx cypress run --spec "cypress/e2e/login.spec.cy.js"` |

Start with the login tests to check access without editing a profile. The full suite submits changes to a shared demo account. Use synthetic data only.

### Code guide

- [Page objects](./cypress/pages) group selectors and actions for login, dashboard checks, profile editing and menu navigation.
- [Test data](./cypress/fixtures/userData.json) provides the login credentials and fixed profile values. The Chance.js scenario generates fresh profile values at runtime.
- [Cypress configuration](./cypress.config.js) sets the demo URL through `e2e.baseUrl`.

---

## Português

Quatro testes de ponta a ponta exercitam a autenticação, a atualização do perfil do funcionário e a navegação pelo menu na [demonstração do OrangeHRM](https://opensource-demo.orangehrmlive.com/web/index.php). Os dois testes de perfil reutilizam o mesmo objeto de página. Um usa dados fixos para facilitar a reprodução do cenário e o outro varia os dados a cada execução.

### Cobertura dos testes

| Arquivo | Cenários | O que o teste faz |
| --- | ---: | --- |
| [login.spec.cy.js](./cypress/e2e/login.spec.cy.js) | 2 | Verifica se o login válido leva ao painel e se credenciais inválidas geram uma mensagem de erro. |
| [user.spec.cy.js](./cypress/e2e/user.spec.cy.js) | 1 | Envia dados fixos do perfil, acessa itens do menu e confere o caminho da URL de cada destino. |
| [userchance.spec.cy.js](./cypress/e2e/userchance.spec.cy.js) | 1 | Usa Chance.js para gerar nomes, identificadores e a data de vencimento da habilitação e envia o formulário de perfil. |

**Limite da cobertura** — Os dois testes de perfil clicam em **Save**. A confirmação de que os dados permanecem salvos após recarregar a página ainda não faz parte dos testes.

### Como executar localmente

Instale o Git e o Node.js com npm. Use uma versão do Node.js compatível com o Cypress 15, como a 22 LTS.

```bash
git clone https://github.com/brunobenitte/Cypress-Automation-OrangeHRM.git
cd Cypress-Automation-OrangeHRM
npm install
```

| Objetivo | Comando |
| --- | --- |
| Abrir o Cypress e selecionar **E2E Testing** | `npx cypress open` |
| Executar todos os testes sem abrir a interface | `npx cypress run` |
| Executar apenas os testes de login | `npx cypress run --spec "cypress/e2e/login.spec.cy.js"` |

Comece pelos testes de login para conferir o acesso sem editar o perfil. A suíte completa envia alterações para uma conta compartilhada de demonstração. Use apenas dados fictícios.

### Organização do código

- [Objetos de página](./cypress/pages) agrupam os seletores e as ações de login, verificação do painel, edição de perfil e navegação pelo menu.
- [Dados de teste](./cypress/fixtures/userData.json) incluem as credenciais de login e os valores fixos do perfil. O cenário com Chance.js gera novos dados de perfil durante a execução.
- [Configuração do Cypress](./cypress.config.js) define a URL da demonstração em `e2e.baseUrl`.

---

[Bruno Benitte](https://github.com/brunobenitte) · [English](#english) · [Português](#português)

