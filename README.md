# Code Connect

Frontend de uma aplicação para compartilhar projetos e códigos. Usuários podem publicar projetos com imagem de capa, descrição e conteúdo em Markdown, além de explorar publicações e interagir por curtidas e comentários.

## Demo

Acesse a aplicação: **[Code Connect na Vercel](https://code-connect-wlln.vercel.app/)**

> Nota: o backend está no plano gratuito do Render, então o primeiro carregamento pode levar alguns segundos.

![Tela inicial do Code Connect](./src/assets/preview.png)

## Funcionalidades

- Cadastro e login com opção de manter a sessão
- Feed de publicações e página de detalhes
- Criação, edição e exclusão das próprias publicações
- Upload de imagem de capa com compressão no navegador
- Exibição do conteúdo da publicação em Markdown
- Curtidas e comentários; autores podem editar e excluir seus comentários
- Perfil com as publicações do usuário
- Rotas protegidas para perfil e gerenciamento de publicações

## Tecnologias

- React
- Vite
- React Router
- CSS Modules
- React Markdown
- Fetch API para comunicação com o backend

## Configuração e execução local

Pré-requisitos: Node.js e npm instalados, além de uma instância da API compatível com o Code Connect.

1. Clone o repositório:

   ```bash
   git clone https://github.com/willianST/code-connect.git
   cd code-connect
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Crie um arquivo `.env` na raiz do projeto, usando `.env.example` como referência, e configure a URL da API:

   ```env
   VITE_API_URL=http://localhost:3000
   ```

   Altere o valor para a URL da sua API quando ela estiver em outro endereço. Se `VITE_API_URL` não estiver definido, o frontend usa `http://localhost:3000`.

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

## Scripts disponíveis

```bash
npm run dev      # inicia o servidor de desenvolvimento
npm run build    # gera a versão de produção em dist/
npm run preview  # serve localmente a versão de produção
npm run lint     # executa o ESLint
```

## API

Este repositório contém apenas o frontend. Cadastro, autenticação, publicações, curtidas e comentários dependem de uma API backend em execução e configurada em `VITE_API_URL`.
