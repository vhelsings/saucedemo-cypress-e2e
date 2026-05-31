# Automação de Testes E2E - Sauce Demo

Este repositório contém a automação do fluxo principal de compra do e-commerce Sauce Demo, desenvolvida com o framework Cypress. O objetivo deste projeto é demonstrar a estrutura de testes de ponta a ponta (E2E) para composição de portfólio em QA.

## Escopo dos Testes

O script de teste (`jornada.cy.js`) executa os seguintes passos de forma automatizada:
1. Autenticação na plataforma com credenciais válidas.
2. Inclusão de um produto no carrinho de compras.
3. Direcionamento para o fluxo de checkout.
4. Preenchimento do formulário com dados de entrega.
5. Confirmação do pedido e validação da tela de sucesso.

## Tecnologias Utilizadas

* Cypress
* Node.js

## Resultados

A execução dos testes gera automaticamente um registro em vídeo do fluxo completo. O arquivo final pode ser encontrado no diretório:
`cypress/videos/jornada.cy.js.mp4`

## Como Executar o Projeto

1. Instale as dependências do projeto:
   npm install

2. Execute os testes em modo headless (segundo plano) para gerar o vídeo:
   npx cypress run

3. Caso queira abrir a interface visual do Cypress:
   npx cypress open
