<!-- API de Gerenciamento de Pedidos (Node.js + PostgreSQL) -->
Este documento descreve como instalar, configurar e utilizar a API de gerenciamento de pedidos. O projeto foi desenvolvido como parte de um teste técnico solicitado pela empresa Jitterbit.

<!-- Tecnologias Utilizadas: -->
Node.js
Express.js
PostgreSQL
JWT (JSON Web Token) dotenv
Postman (para testes da API)

<!-- Pré-requisitos -->
Antes de executar o projeto é necessário possuir os seguintes softwares instalados:
Node.js
PostgreSQL
Git
Postman (opcional para testes da API) 

<!-- Inicializando o Projeto Node -->
Para iniciar um projeto Node.js execute:
npm init -y
Esse comando criará o arquivo package.json responsável pelo gerenciamento das dependências do projeto.

<!-- Instalação das Dependências -->
Instalar as bibliotecas necessárias para o funcionamento da API:
npm install express pg dotenv jsonwebtoken
Descrição das dependências:
express: framework para criação da API
pg: biblioteca de conexão com PostgreSQL dotenv: leitura de variáveis de ambiente jsonwebtoken: geração e validação de tokens JWT 

<!-- Configuração do Banco de Dados -->
Criar o banco de dados: CREATE DATABASE ordersdb;
Criar as tabelas:
CREATE TABLE "Order" (
    orderId VARCHAR(50) PRIMARY KEY,
    value NUMERIC,
    creationDate TIMESTAMP
);
CREATE TABLE Items (
    id SERIAL PRIMARY KEY,
    orderId VARCHAR(50),
    productId INTEGER,
    quantity INTEGER,
    price NUMERIC,
    FOREIGN KEY (orderId) REFERENCES "Order"(orderId)
);

<!-- Configuração do Arquivo .env -->
Criar um arquivo chamado .env na raiz do projeto contendo:
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=123456
DB_NAME=ordersdb
JWT_SECRET=segredo_super_secreto

<!-- Executando a API -->
Para iniciar o servidor execute:
node server.js ou npm start
Após iniciar, a API estará disponível em: http://localhost:3000

<!-- Autenticação JWT -->
Para acessar os endpoints protegidos é necessário gerar um token JWT.
Endpoint de login:
POST /login
Exemplo de requisição:
{
"username": "admin",
"password": "123"
}
Resposta esperada:
{
"token": "TOKEN_GERADO"
}
Esse token deve ser enviado no header das requisições:
Authorization: Bearer TOKEN_GERADO

<!-- Endpoints Disponíveis -->
Criar pedido
POST /order
Buscar pedido
GET /order/:id
Listar pedidos
GET /order/list/all
Atualizar pedido
PUT /order/:id
Deletar pedido
DELETE /order/:id

<!-- Exemplo de Requisição para Criar Pedido -->
POST /order
{
"numeroPedido": "v10089015vdb-01",
"valorTotal": 10000,
"dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
"items": [
{
"idItem": "2434",
"quantidadeItem": 1,
"valorItem": 1000
}
]
}
Antes de salvar no banco, a API realiza um mapeamento dos campos para o formato interno utilizado:
{
"orderId": "v10089016vdb",
"value": 10000,
"creationDate": "2023-07-19T12:24:11.529Z",
"items": [
{
"productId": 2434,
"quantity": 1,
"price": 1000
}
]
}

<!-- Testando a API com Postman -->
1.Abrir o Postman
2.Criar uma nova requisição
3.Selecionar o método HTTP (GET, POST, PUT ou DELETE)
4.Informar a URL da API

Exemplo:
http://localhost:3000/order
Para requisições POST ou PUT: Selecionar Body -> raw -> JSON
Adicionar o header: Content-Type: application/json
Caso utilize autenticação: Authorization: Bearer TOKEN

<!-- Observações -->
Esta API foi desenvolvida para demonstrar conceitos de:
-	criação de API REST
-	integração com banco de dados PostgreSQL
-	autenticação utilizando JWT
-	organização de endpoints e estrutura de projeto Node.js
