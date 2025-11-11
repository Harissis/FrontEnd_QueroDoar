<<<<<<< HEAD
# Startup - Free Next.js Startup Website Template

Startup is a free, open-source, and premium-quality [**Next.js startup website template**](https://nextjstemplates.com/templates/startup) that comes with everything you need to launch a startup, business, or SaaS website, including all essential sections, components, and pages.

If you're looking for a high-quality and visually appealing, feature-rich Next.js Template for your next startup, SaaS, or business website, this is the perfect choice and starting point for you!

### ✨ Key Features
- Crafted for Startup and SaaS Business
- Next.js and Tailwind CSS
- All Essential Business Sections and Pages
- High-quality and Clean Design
- Dark and Light Version
- TypeScript Support
and Much More ...

### 🙌 Detailed comparison between the Free and Pro versions of Startup

| Feature             | Free | Pro |
|---------------------|------------|----------|
| Next.js Landing Page             | ✅ Yes      | ✅ Yes      |
| All The Integrations - Auth, DB, Payments, Blog and many more ...             | ❌ No      | ✅ Yes |
| Homepage Variations             | 1      | 2 |
| Additional SaaS Pages and Components             | ❌ No      | ✅ Yes |
| Functional Blog with Sanity       | ❌ No      | ✅ Yes |
| Use with Commercial Projects            | ✅ Yes      | ✅ Yes      |
| Lifetime Free Updates             | ✅ Yes      | ✅ Yes |
| Email Support       | ❌ No         | ✅ Yes       |
| Community Support         | ✅ Yes         | ✅ Yes       |


### [🔥 Get Startup Pro](https://nextjstemplates.com/templates/saas-starter-startup)

[![Startup Pro](https://raw.githubusercontent.com/NextJSTemplates/startup-nextjs/main/startup-pro.webp)](https://nextjstemplates.com/templates/saas-starter-startup)

Startup Pro - Expertly crafted for fully-functional, high-performing SaaS startup websites. Comes with with Authentication, Database, Blog, and all the essential integrations necessary for SaaS business sites.


- [🚀 View Free Demo](https://startup.nextjstemplates.com/)

- [🚀 View Pro Demo](https://startup-pro.nextjstemplates.com/)

- [📦 Download](https://nextjstemplates.com/templates/startup)

- [🔥 Get Pro](https://nextjstemplates.com/templates/saas-starter-startup)

- [🔌 Documentation](https://nextjstemplates.com/docs)

### ⚡ Deploy Now

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FNextJSTemplates%2Fstartup-nextjs)

[![Deploy with Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/NextJSTemplates/startup-nextjs)


### 📄 License
Startup is 100% free and open-source, feel free to use with your personal and commercial projects.

### 💜 Support
If you like the template, please star this repository to inspire the team to create more stuff like this and reach more users like you!

### ✨ Explore and Download - Free [Next.js Templates](https://nextjstemplates.com)

### Update Log

**10 April 2025**
- Fix peer deps issue with Next.js 15
- Upgrade to tailwind v4
- Refactored blog cards for handling edge cases(text ellipsis on bio, keeping author details at the bottom etc.)
- Re-wrote blog details page with icons separation, fallback author image and better markup.
- Fixed duplicate key errors on homepage.
- Separated icons on theme-switcher button, and refactored scroll-to-top button.

**29 Jan 2025**
- Upgraded to Next.js 15
=======
# QueroDoar
✨ Sobre o aplicativo

O Quero Doar! é um sistema criado para ajudar pessoas em situação de vulnerabilidade por meio da solidariedade.
Ele conecta doadores, pontos de coleta e beneficiários, tornando o processo de doação simples, rápido e eficiente.

O backend foi desenvolvido em Spring Boot, com autenticação JWT e banco de dados MySQL, garantindo segurança e escalabilidade.


## 🛠️ Tecnologias utilizadas

| Categoria          | Tecnologias                               |
| ------------------ | ----------------------------------------- |
| **Backend**        | Spring Boot, Spring Security, JWT, Lombok |
| **Banco de Dados** | MySQL                                     |
| **Ferramentas**    | Postman, Insomnia, Maven                  |


## 🧩 Funcionalidades principais


✅ Cadastro e login de usuários

✅ Autenticação com JWT

✅ Registro de doações vinculadas ao usuário logado

✅ Painel administrativo: listar, editar e excluir doações

✅ Busca de doações por CPF do doador

✅ Controle de acesso por roles (USER / ADMIN)


## 🔐 Autenticação e segurança

O sistema utiliza JWT (JSON Web Token) para autenticação sem estado.

Cada requisição protegida deve conter o header:

Authorization: Bearer <seu_token_jwt>


Usuários com ROLE_USER podem registrar e listar suas doações.

Usuários com ROLE_ADMIN têm acesso total à gestão de doações.



## ⚙️ Como rodar o projeto localmente

**1️⃣ Clone o repositório ou baixe**

git clone https://github.com/Harissis/QueroDoar.git

**2️⃣ Configure o banco de dados**

Crie um banco de dados MySQL local e ajuste seu arquivo

src/main/resources/application.properties com suas credenciais:

spring.datasource.url=jdbc:mysql://localhost:3306/querodoar

spring.datasource.username=root

spring.datasource.password=123456

spring.jpa.hibernate.ddl-auto=update

**Configuração da secret**

api.security.token.secret=minha_chave_super_secreta

Você pode usar qualquer banco relacional de sua preferência,
desde que ajuste a URL e o driver adequadamente.

**3️⃣ Execute o projeto**

Rode o servidor backend com Maven:

mvn spring-boot:run

## 🧠 Estrutura do projeto (backend)

📦 src/main/java/com/projetodoacao/querodoar

 ┣ 📂 Controllers      
 ┣ 📂 Service            
 ┣ 📂 Repository       
 ┣ 📂 Dto        
 ┗ 📂 Model   


## 💻 Repositórios

Parte	Repositório	Descrição

🧩 Backend	github.com/Harissis/QueroDoar

	API REST com Spring Boot
	
⚛️ Frontend	(em desenvolvimento)	Interface React conectada ao backend
 
## 👨‍💻 Autor

Desenvolvido por Rafael Alves Harissis

**💼 LinkedIn** https://www.linkedin.com/in/rafaelharissis

**🐙 GitHub** https://github.com/Harissis
>>>>>>> d30d46ce8b6f6e959860bb38103968fd8993ba77
