# Sistema Simples de Login

Este é um mini-projeto desenvolvido com **NestJS**, com o objetivo de praticar autenticação de usuários no backend utilizando boas práticas e ferramentas modernas do ecossistema.

## 🚀 Tecnologias utilizadas

- **@nestjs/jwt**: geração de tokens de autenticação JWT  
- **bcrypt**: hash e comparação segura de senhas  
- **class-validator** e **class-transformer**: validação e transformação de dados nos endpoints  
- **Prisma ORM**: gerenciamento e persistência de dados no banco  

## 🔐 Funcionalidades

O sistema implementa um fluxo básico de autenticação com dois endpoints principais:

### `POST /auth/register`
Responsável por registrar um novo usuário no sistema.

- Recebe dados como email e senha  
- Realiza validações  
- Armazena a senha de forma criptografada  
- Retorna um **access token JWT**

### `POST /auth/login`
Responsável por autenticar um usuário existente.

- Recebe email e senha  
- Verifica as credenciais  
- Retorna um **access token JWT** válido

## 📌 Objetivo do projeto

Este projeto foi desenvolvido com foco educacional, visando consolidar conhecimentos em:

- Autenticação com JWT  
- Segurança no armazenamento de senhas  
- Validação de dados no backend  
- Estruturação de aplicações com NestJS  
