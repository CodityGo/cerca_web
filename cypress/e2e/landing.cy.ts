/// Con el backend local arriba y sembrado (`npm run seed:demo`).
describe('Landing de Cerca', () => {
  beforeEach(() => {
    cy.visit('/')
    // El HTML llega escrito: hay que esperar a que la página responda.
    cy.window().should((win) => {
      const app = (
        win as unknown as { useNuxtApp?: () => { isHydrating?: boolean } }
      ).useNuxtApp?.()
      expect(app?.isHydrating).to.equal(false)
    })
  })

  it('pinta lo que hay en el back office', () => {
    cy.request('http://localhost:3100/CER/landing').then(({ body }) => {
      cy.get('#hero-title').should(
        'have.text',
        body.data.texts['landing.hero_title'],
      )
      cy.get('.services-list li').should(
        'have.length',
        body.data.services.length,
      )
      cy.contains('.services-list', body.data.services[0].name)
      cy.get('.faq-list details').should('exist')
    })
    cy.screenshot('escritorio', { capture: 'fullPage' })
  })

  it('valida el formulario y envía un mensaje', () => {
    cy.intercept('POST', '**/CER/contact').as('contact')
    cy.get('#contacto form button').click()
    cy.get('.field-error').should('have.length', 3)
    cy.get('#contact-name').type('Prueba de la landing')
    cy.get('#contact-email').type('prueba@example.com')
    cy.get('#contact-message').type('Un mensaje enviado por Cypress.')
    cy.get('#contacto form button').click()
    cy.wait('@contact').its('response.statusCode').should('be.lessThan', 300)
    cy.contains('Recibimos tu mensaje')
  })

  it('en celular no se desborda y el menú lleva a la sección', () => {
    cy.viewport(390, 844)
    cy.document().then((doc) =>
      expect(doc.documentElement.scrollWidth).to.be.at.most(390),
    )
    cy.screenshot('celular', { capture: 'fullPage' })
    cy.get('.mobile-toggle-btn').click()
    cy.get('.mobile-menu .drawer-nav-list a').first().click()
    cy.location('hash').should('eq', '#servicios')
  })

  it('muestra los documentos legales', () => {
    cy.get('.layout-footer a[href="/legal/terminos"]').click()
    cy.get('h1').should('contain.text', 'Términos')
  })
})
