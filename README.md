# UserAuth
Um projeto full stack de autenticação de usuários. O projeto permite a criação de contas e login seguro, onde é redirecionado a uma página protegida do usuário. Essa página contém informações sobre a própria conta, e permite fazer logout e exclusão da conta.

<hr>

## O que este projeto faz?
- Criação de conta do usuário
- Login com validação de dados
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


Abra a pasta `src` e crie um arquivo `.env` com a seguinte variável
```bash
URI=linkAqui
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