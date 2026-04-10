# 🚀 Node API Base

Uma base limpa, segura e escalável para criação de APIs em **Node.js** utilizando **Express** e **TypeScript**.

Este repositório foi desenvolvido para servir como ponto de partida em novos projetos, permitindo que você inicie rapidamente com uma estrutura profissional e pronta para produção.

---

## 📌 Tecnologias Utilizadas

- **Node.js**
- **Express**
- **TypeScript**
- **ES Modules**
- **Helmet** – Segurança de headers HTTP
- **CORS** – Controle de acesso entre origens
- **Morgan** – Logs de requisições
- **Compression** – Compressão de respostas
- **Express Rate Limit** – Proteção contra ataques de força bruta
- **Dotenv** – Gerenciamento de variáveis de ambiente
- **TSX** – Execução de TypeScript em ambiente de desenvolvimento

---

## 📁 Estrutura do Projeto

```plaintext
node-api-base/
├── src/
│   ├── config/
│   │   └── env.ts
│   ├── middlewares/
│   │   └── error.middleware.ts
│   ├── routes/
│   │   └── index.ts
│   ├── app.ts
│   └── server.ts
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

---

## ⚙️ Instalação

Clone o repositório:

```bash
git clone https://github.com/devsouza87/node-api-base.git
```

Acesse a pasta do projeto:

```bash
cd node-api-base
```

Instale as dependências:

```bash
npm install
```

---

## 🔐 Configuração das Variáveis de Ambiente

Crie o arquivo `.env` com base no `.env.example`:

```bash
cp .env.example .env
```

Edite as variáveis conforme necessário:

```env
NODE_ENV=development
PORT=3000
CORS_ORIGIN=http://localhost:5173
```

---

## ▶️ Executando o Projeto

### 🔧 Ambiente de Desenvolvimento

```bash
npm run dev
```

O servidor estará disponível em:

```
http://localhost:3000
```

---

### 📦 Build para Produção

```bash
npm run build
npm start
```

---

## 🌐 Endpoints Disponíveis

| Método | Endpoint      | Descrição     |
| ------ | ------------- | ------------- |
| GET    | `/`           | Status da API |
| GET    | `/api`        | Status da API |
| GET    | `/api/health` | Health Check  |

### 📌 Exemplo de Resposta

```json
{
  "message": "API funcionando corretamente 🚀"
}
```

---

## 📜 Scripts Disponíveis

| Script          | Descrição                                  |
| --------------- | ------------------------------------------ |
| `npm run dev`   | Executa o servidor em modo desenvolvimento |
| `npm run build` | Compila o projeto com TypeScript           |
| `npm start`     | Executa a versão de produção               |

---

## 🔒 Recursos de Segurança

- ✅ Helmet para proteção de headers HTTP
- ✅ CORS configurável
- ✅ Rate Limiting contra ataques de força bruta
- ✅ Compressão de respostas
- ✅ Tratamento global de erros
- ✅ Variáveis de ambiente seguras
- ✅ Graceful Shutdown
- ✅ Limitação de payload JSON

---

## 📦 Reutilizando esta Base em Novos Projetos

Caso deseje utilizar este template em outro projeto, remova o repositório remoto original e adicione o seu.

Verificar o repositório remoto atual:

```bash
git remote -v
```

Remover o repositório remoto:

```bash
git remote remove origin
```

Adicionar um novo repositório:

```bash
git remote add origin <url-do-seu-repositorio>
```

Enviar o código:

```bash
git push -u origin main
```

---

## 📄 Configurações Importantes

### 📌 tsconfig.json

- Utiliza **NodeNext** para suporte a ES Modules.
- Compila os arquivos para a pasta `dist`.

### 📌 package.json

```json
{
  "type": "module",
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js"
  }
}
```

---

## 🚀 Próximos Passos

Esta base pode ser expandida com:

- 🔐 Autenticação com JWT ou OAuth
- 🗄️ Integração com Prisma e PostgreSQL
- 🐳 Docker e Docker Compose
- 📚 Documentação com Swagger/OpenAPI
- 🧪 Testes com Jest e Supertest
- 📦 CI/CD com GitHub Actions
- ☁️ Deploy na Render, Railway ou Vercel

---

## 👨‍💻 Autor

Desenvolvido por **Cesar Augusto Amorim de Souza**.

Este projeto faz parte da sua jornada para se tornar um **Desenvolvedor Full Stack JavaScript**.

---

## 📜 Licença

Este projeto está sob a licença MIT. Sinta-se livre para utilizá-lo e modificá-lo.

---

## ⭐ Contribuição

Se este repositório foi útil para você, considere deixar uma estrela no GitHub!
