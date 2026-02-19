# 🛒 CyberMarket - Fullstack B2B/B2C Marketplace

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![.Net](https://img.shields.io/badge/.NET-5C2D91?style=for-the-badge&logo=.net&logoColor=white)
![C#](https://img.shields.io/badge/c%23-%23239120.svg?style=for-the-badge&logo=c-sharp&logoColor=white)
![SQLite](https://img.shields.io/badge/sqlite-%2307405e.svg?style=for-the-badge&logo=sqlite&logoColor=white)

> Um ecossistema de e-commerce completo, focado em alta performance e segurança. Desenvolvido para demonstrar habilidades avançadas em arquitetura de software, desenvolvimento de APIs RESTful e criação de interfaces dinâmicas.

---

## 📸 Telas do Projeto

*(Adicione aqui os prints do seu projeto. Tire um print da tela de Login, do Dashboard com os produtos, e da Sidebar do Carrinho aberta. Arraste as imagens para cá!)*

## 🚀 Funcionalidades

- **Autenticação Segura:** Login e Registro utilizando **JWT (JSON Web Tokens)** e senhas criptografadas com **BCrypt**.
- **Controle de Acesso (RBAC):** Separação de perfis entre Compradores (`Buyer`) e Vendedores (`Seller`).
- **Gerenciamento de Produtos:** Vendedores podem cadastrar produtos via Modal com atualização em tempo real na vitrine.
- **Carrinho de Compras:** Gerenciamento de estado global utilizando **Context API** do React para adicionar, remover e calcular totais dinamicamente.
- **Checkout e Pedidos:** Integração completa do carrinho com o backend, deduzindo estoque e salvando o histórico de compras de forma transacional no banco de dados.
- **Interface Responsiva e Moderna:** Estilização componentizada utilizando **Tailwind CSS** em um tema *Dark/Cyberpunk*.

## 🛠️ Tecnologias Utilizadas

### Frontend (`/marketplace-web`)
* **React 18** (com Vite para build ultrarrápido)
* **TypeScript** para tipagem estática e segurança de código
* **Tailwind CSS** para estilização utilitária
* **Context API** para gerenciamento de estado
* **Axios** para consumo da API com interceptors (injeção de Token)
* **Lucide React** para iconografia

### Backend (`/Marketplace.Api`)
* **.NET 8 (C#)** construindo uma Minimal/Controller API
* **Entity Framework Core 8** como ORM
* **SQLite** como banco de dados relacional (fácil portabilidade)
* **JWT Bearer** para segurança e validação de rotas
* **BCrypt.Net** para hashing de senhas

---

## ⚙️ Como executar o projeto localmente

Para clonar e rodar esta aplicação, você precisará do [Git](https://git-scm.com), [Node.js](https://nodejs.org/en/) e do [.NET 8 SDK](https://dotnet.microsoft.com/en-us/download/dotnet/8.0) instalados na sua máquina.

### 1. Backend (API)
```bash
# Clone este repositório
$ git clone [https://github.com/SEU_USUARIO/MeuMarketplace.git](https://github.com/SEU_USUARIO/MeuMarketplace.git)

# Acesse a pasta do backend
$ cd MeuMarketplace/Marketplace.Api

# Restaure os pacotes e crie o banco de dados (Migrations)
$ dotnet ef database update

# Execute a API
$ dotnet run