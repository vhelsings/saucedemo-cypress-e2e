describe('Fluxo Principal do E-commerce', () => {
  
  it('Deve fazer login, adicionar produto ao carrinho e finalizar a compra', () => {
    // Acessa o site automaticamente pela baseUrl configurada
    cy.visit('https://www.saucedemo.com')

    // Faz o Login
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    // Valida se entrou na página de produtos
    cy.url().should('include', '/inventory.html')

    // Adiciona o primeiro produto ao carrinho
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    
    // Entra no carrinho de compras
    cy.get('[data-test="shopping-cart-badge"]').click()
    cy.url().should('include', '/cart.html')

    // Avança para o Checkout
    cy.get('[data-test="checkout"]').click()

    // Preenche os dados de entrega (Pode deixar esses dados falsos mesmo)
    cy.get('[data-test="firstName"]').type('QA')
    cy.get('[data-test="lastName"]').type('Test')
    cy.get('[data-test="postalCode"]').type('12345')
    cy.get('[data-test="continue"]').click()

    // Finaliza a compra
    cy.url().should('include', '/checkout-step-two.html')
    cy.get('[data-test="finish"]').click()

    // Validação final de sucesso
    cy.url().should('include', '/checkout-complete.html')
    cy.get('[data-test="complete-header"]').should('have.text', 'Thank you for your order!')
  })
})