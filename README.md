<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

<p align="center">
  <b>A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</b>
</p>

<p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>

<h2>📦 Database Setup</h2>

<p><b>Start MySQL with Docker:</b></p>
<pre><code>$ docker-compose up -d
</code></pre>

<p><b>Run Prisma migrations:</b></p>
<pre><code>$ npx prisma migrate dev --name init
</code></pre>

<p><b>(Optional) Open Prisma Studio:</b></p>
<pre><code>$ npx prisma studio
</code></pre>

<h2>⚙️ Environment Variables</h2>

<p>Create a <code>.env</code> file in the project root:</p>
<pre><code>DATABASE_URL="mysql://user:password@localhost:3306/dbname"
JWT_SECRET="your_secret_key"
PORT=3000
</code></pre>

<h2>🚀 Running the app</h2>

<pre><code># development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
</code></pre>


---

## 📌 Description

This is a **NestJS backend project** using:

- **Prisma ORM** with **MySQL**
- **Docker Compose** for local MySQL simulation
- **JWT authentication**
- **Class Validators & Pipes** for validation and type checking
- **Postman** for API documentation  
  👉 [API Documentation](https://documenter.getpostman.com/view/23680061/2sB3Hkr16x)

---

## ⚙️ Project Setup

### Prerequisites
- [Node.js](https://nodejs.org/) v18+
- [Docker](https://www.docker.com/) & [Docker Compose](https://docs.docker.com/compose/)
- [Prisma](https://www.prisma.io/) CLI (`npm i -g prisma`)

### Installation
```bash
# install dependencies
$ npm install
