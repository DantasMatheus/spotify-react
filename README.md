# Spotify React

Recriação da interface web do Spotify em React, feita como projeto de estudo e portfólio. O projeto começou na Imersão Front-end da Alura e continua evoluindo, com o objetivo de virar um portfólio full stack, onde o campo de busca encontra meus projetos públicos com a ajuda de um back-end em Spring Boot.

**[Ver o projeto funcionando](https://dantasmatheus.github.io/spotify-react/)**

> Projeto de estudo, sem fins comerciais e sem vínculo com o Spotify. A marca e o layout de referência pertencem aos seus donos.

<!-- Print da tela: salve em docs/tela-inicial.png e troque este comentário por ![Tela inicial do projeto](docs/tela-inicial.png) -->

## O que já está pronto

- **Barra lateral** com navegação para Início, Buscar e Sobre mim, área de biblioteca e chamada para criar playlist
- **Cabeçalho** com botões de voltar e avançar, campo de busca e botões de inscrição e login
- **Tela inicial** com mensagem de boas-vindas e 15 cards de playlists por categoria
- **Página Sobre mim**, acessada em `/sobre-mim`
- **Player de música no rodapé** com informações da faixa, botões de reprodução, aleatório, repetir, barra de progresso e controle de volume
- **Base de artistas de exemplo** em `api-artists/artists.json`, da primeira versão do projeto

Nesta etapa a interface é estática. A busca e o player ainda não têm comportamento, e é isso que as próximas etapas vão resolver.

## Tecnologias

- React 19, criado com Create React App
- JavaScript, HTML e CSS, com um arquivo de estilo por componente
- Bootstrap Icons
- Testing Library, configurada para os testes

## Estrutura

```
src/
├── App.js              # monta a página e escolhe entre a tela inicial e o Sobre mim
├── components/
│   ├── Header/         # navegação, busca e login
│   ├── Sidebar/        # menu lateral e biblioteca
│   ├── Main/           # tela inicial com os cards de playlists
│   ├── About/          # página Sobre mim
│   └── Footer/         # player de música
└── assets/             # ícones e capas das playlists
api-artists/
└── artists.json        # dados dos artistas
```

## Como rodar

Você precisa do Node.js instalado.

```bash
git clone https://github.com/DantasMatheus/spotify-react.git
cd spotify-react
npm install
npm start
```

A aplicação abre em `http://localhost:3000/spotify-react`, e a página Sobre mim fica em `http://localhost:3000/spotify-react/sobre-mim`.

## Próximas etapas

- [ ] Transformar o campo de busca em uma busca pelos meus projetos públicos no GitHub, com os resultados em cards
- [ ] Remover os logos do Spotify e criar uma identidade visual própria
- [ ] Criar uma API REST em Spring Boot, organizada em controllers, services e repositories, que busca meus repositórios na API do GitHub e entrega os dados para a busca
- [ ] Guardar os projetos em um banco de dados, para não depender de uma chamada ao GitHub a cada busca
- [ ] Dar comportamento ao player de música
- [x] Publicar uma versão online, com deploy automático no GitHub Pages

## Autor

Matheus Dantas, analista de sistemas pleno.

[LinkedIn](https://www.linkedin.com/in/mdantas21/) · [GitHub](https://github.com/DantasMatheus)
