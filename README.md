# UserAuth
Um projeto full stack de autenticação de usuários. O projeto permite a criação de contas e login seguro, além de uma página principal protegida para usuários logados. Essa página contém informações sobre a conta do usuário, e permite fazer logout e exclusão da conta.

<hr>

## O que este projeto faz?
- Criação de conta do usuário
- Login com validação de dados
- Criptografa a senha do usuário usando bcrypt
- Valida a identidade do usuário com JWT.
- Redirecionamento após logar com sucesso
- Visualização de informações da conta
- Logout e exclusão de conta.

<hr>

## Linguagens e ferramentas usadas:
### Front-End
- React
- Javascript
- styled-components

### Back-End
- Node.Js
- Express
- MongoDB
- Mongoose

### Versionamento e segurança
- Git
- Dotenv
- Bcrypt
- Jsonwebtoken

<hr>

## Como usar?
### Pré-requisitos
- NodeJS
- MongoDB Atlas

Clone o repositório e abra a pasta do projeto
```bash
git clone https://github.com/developerferreira/userauth.git
cd userauth
```

Instale as dependências
```bash
npm install
```

Configure um cluster no MongoDB Atlas e salve a URI para usá-la abaixo.


Abra a pasta `src` e crie um arquivo `.env` com as seguintes variáveis
```bash
URI=linkAqui
SECRET=seuSecret
PORT=3000 (opcional)
```

### Iniciar Front-End:
Inicie o site usando o comando
```bash
npm run dev
```

### Iniciar Back-End:
Agora, para iniciar o servidor é necessário entrar na pasta `src` :
```bash
cd src
node server.js
```