# Portfólio de Vitor Assunção Silva

Meu site pessoal, com projetos de dados, SQL, Python e desenvolvimento de software.

**Site:** [vitor-assuncao.github.io](https://vitor-assuncao.github.io/)

A página abre com um gráfico interativo do meu projeto de detecção de fraude: arraste o controle para ver quantas fraudes são encontradas conforme a quantidade de compras revisadas. Revisando os 30% de maior score, o resultado é 70% das fraudes.

## Projetos apresentados

| Projeto | O que é | Tecnologias |
|---|---|---|
| [Detecção de fraude](https://github.com/vitor-assuncao/Projeto-fraude-UNIPDS) | Estudo de 150 mil transações, com avaliação do score em uso e recomendações ([relatório](https://github.com/vitor-assuncao/Projeto-fraude-UNIPDS/blob/main/2.SQL/relatorios/relatorio_fraude.md)) | SQL, BigQuery, Python, Pandas |
| [Catálogo de vendas (TCC)](https://github.com/vitor-assuncao/TCC) | Produtos, pedidos, estoque e metas para uma fábrica e seus representantes | React, Node.js, Express, MySQL |
| [Microsserviço de férias e folgas](https://github.com/vitor-assuncao/time-off-microservice) | Exercício técnico de sincronização de saldos entre dois sistemas, desenvolvido com agentes de IA | TypeScript, NestJS, SQLite |
| [UltraFit Academy](https://github.com/vitor-assuncao/ultrafit-academy-system) | Gestão de alunos, treinos e avaliações físicas, feita em grupo | React, Node.js, MySQL |
| [Organizador de campeonato](https://github.com/vitor-assuncao/organizador-de-campeonato) | Cadastro de times, geração de jogos e placares | JavaScript, Express, MySQL |
| [Analisador de linguagem própria](https://github.com/vitor-assuncao/Compilador) | Análise léxica e sintática de uma linguagem em português | Java |
| [Quadro Kanban](https://github.com/vitor-assuncao/Kanban_Board) | Tarefas com arrastar e soltar e tema escuro | HTML, CSS, JavaScript |

## Como o site é feito

React com Vite. Para rodar no seu computador, instale o [Node.js](https://nodejs.org/) 22.12 ou mais recente e, na pasta do projeto:

```
npm install
npm run dev
```

A cada push na branch `main`, o GitHub Actions gera a versão final (`npm run build`) e publica no GitHub Pages.

| Arquivo | Conteúdo |
|---|---|
| `src/App.jsx` | Textos, projetos e estrutura da página |
| `src/CurvaDeFraude.jsx` | Gráfico interativo; os dados ficam na lista `captura` |
| `src/style.css` | Cores, layout e adaptação para celular |
| `public/Curriculo_Vitor_Assuncao.pdf` | Currículo do botão de download; para atualizar, troque o arquivo mantendo o nome |
| `index.html` | Título, descrição e ícone da página |

## Contato

[LinkedIn](https://www.linkedin.com/in/vitor-assuncao-silva/) · [GitHub](https://github.com/vitor-assuncao)
