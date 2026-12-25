import { useEffect } from 'react'
import CurvaDeFraude from './CurvaDeFraude.jsx'

const github = 'https://github.com/vitor-assuncao'

const taxas = [
  { situacao: 'Nenhum documento entregue', taxa: 16 },
  { situacao: 'Valor acima de R$ 500', taxa: 15 },
  { situacao: 'Entre 0h e 5h', taxa: 11 },
  { situacao: 'Média de todas as compras', taxa: 5, media: true },
]

const outrosProjetos = [
  { nome: 'UltraFit Academy', repo: 'ultrafit-academy-system', tec: 'React, Node.js, MySQL', descricao: 'Gestão de alunos, treinos e avaliações físicas para professores de academia. Trabalho em grupo com seis autores.' },
  { nome: 'Organizador de campeonato', repo: 'organizador-de-campeonato', tec: 'JavaScript, Express, MySQL', descricao: 'Cadastra times, gera os jogos e atualiza os placares, com os dados em um banco relacional.' },
  { nome: 'Analisador de linguagem própria', repo: 'Compilador', tec: 'Java', descricao: 'Análise léxica e sintática de uma linguagem com palavras-chave em português.' },
  { nome: 'Quadro Kanban', repo: 'Kanban_Board', tec: 'HTML, CSS, JavaScript', descricao: 'Tarefas com arrastar e soltar, tema escuro e armazenamento no navegador, sem bibliotecas.' },
]

function Abertura() {
  return (
    <header className="abertura">
      <nav className="faixa topo" aria-label="Principal">
        <a href="#projetos">Projetos</a>
        <a href="#sobre">Sobre</a>
        <a href="#contato">Contato</a>
      </nav>
      <div className="faixa palco">
        <div>
          <h1>Vitor Assunção Silva</h1>
          <p className="resumo">Cientista da computação com foco em engenharia de dados. Uso SQL e Python para transformar dados brutos em decisões.</p>
          <a className="botao" href="/Curriculo_Vitor_Assuncao.pdf" download>Baixar currículo (PDF)</a>
        </div>
        <CurvaDeFraude />
      </div>
    </header>
  )
}

function ProjetoFraude() {
  return (
    <section className="fraude">
      <div className="texto">
        <h2>Detecção de fraude em compras online</h2>
        <p>Um estudo em duas etapas sobre 150 mil transações, das quais 5% são fraude. Em SQL, no BigQuery, juntei quatro tabelas em uma base de modelagem e avaliei o score que já estava em uso. Em Python, unifiquei arquivos Excel, CSV e JSON, tratei duplicatas e valores ausentes e comparei compras legítimas e fraudulentas.</p>
        <p><strong>O que encontrei:</strong> o score funciona bem no topo da fila, mas 21% das fraudes recebem nota baixa e passariam despercebidas.</p>
        <p><strong>O que recomendei:</strong> revisar primeiro os 30% de maior score, tornar obrigatória a revisão acima de R$ 500 e recalibrar o modelo.</p>
        <p className="tec">SQL, BigQuery, Python, Pandas, Matplotlib e Seaborn. Capstone da UniPDS, 2026.</p>
        <p className="links">
          <a href={`${github}/Projeto-fraude-UNIPDS/blob/main/2.SQL/relatorios/relatorio_fraude.md`}>Ler o relatório</a>
          <a href={`${github}/Projeto-fraude-UNIPDS/tree/main/2.SQL`}>Ver a etapa em SQL</a>
          <a href={`${github}/Projeto-fraude-UNIPDS/tree/main/3.Python`}>Ver a etapa em Python</a>
        </p>
      </div>
      <figure className="barras">
        <figcaption>Taxa de fraude por situação da compra</figcaption>
        <ul>
          {taxas.map(({ situacao, taxa, media }) => (
            <li key={situacao} className={media && 'media'}>
              <span>{situacao} <strong>{taxa}%</strong></span>
              <i style={{ '--v': taxa }} />
            </li>
          ))}
        </ul>
      </figure>
    </section>
  )
}

function ProjetosEmDestaque() {
  return (
    <section className="dupla">
      <article className="texto">
        <h2>TCC: catálogo de vendas para fábrica e representantes</h2>
        <p>Meu trabalho de conclusão de curso em Ciência da Computação. A fábrica cadastra produtos, representantes e metas. Os representantes consultam o catálogo, cadastram clientes e registram pedidos.</p>
        <p>O banco tem sete tabelas e duas views, que calculam as vendas por produto e o quanto cada representante atingiu da meta.</p>
        <p className="tec">React, Node.js, Express e MySQL. 2025.</p>
        <p className="links"><a href={`${github}/TCC`}>Ver o código do TCC</a></p>
      </article>
      <article className="texto">
        <h2>Microsserviço de férias e folgas</h2>
        <p>Exercício técnico: manter o saldo de folgas igual em dois sistemas que podem alterá-lo ao mesmo tempo. O serviço reserva os dias, confirma com o sistema externo e marca conflitos para revisão humana.</p>
        <p>Se o sistema externo cai, a reserva é mantida para nova tentativa. Testes de ponta a ponta simulam essa falha. Desenvolvido com agentes de IA, como pedia o exercício.</p>
        <p className="tec">TypeScript, NestJS, TypeORM, SQLite e Jest. 2026.</p>
        <p className="links"><a href={`${github}/time-off-microservice`}>Ver o código do microsserviço</a></p>
      </article>
    </section>
  )
}

function OutrosProjetos() {
  return (
    <section>
      <h2>Outros projetos</h2>
      <ul className="lista">
        {outrosProjetos.map(({ nome, repo, tec, descricao }) => (
          <li key={repo}>
            <a href={`${github}/${repo}`}>{nome}</a>
            <p>{descricao}</p>
            <span className="tec">{tec}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Sobre() {
  return (
    <section className="sobre" id="sobre">
      <div className="texto">
        <h2>Sobre mim</h2>
        <p>Sou bacharel em Ciência da Computação pela PUC-SP. Tenho experiência com automação de processos e manipulação de dados no setor ferroviário, na MRS Logística, criando soluções com Python, SQL e Excel avançado.</p>
        <p>Hoje me dedico à engenharia de dados: construção de pipelines, tratamento e transformação de dados e automação.</p>
      </div>
      <dl>
        <dt>Dados</dt><dd>Python, SQL, ETL e ELT, Excel com VBA e Power Query</dd>
        <dt>Desenvolvimento</dt><dd>JavaScript, Node.js, React, HTML, CSS, Java e C</dd>
        <dt>Ferramentas</dt><dd>Git, GitHub, SharePoint e Autodesk Construction Cloud</dd>
      </dl>
    </section>
  )
}

function Contato() {
  return (
    <footer id="contato">
      <div className="faixa">
        <h2>Vamos conversar sobre dados?</h2>
        <p className="links">
          <a href="https://www.linkedin.com/in/vitor-assuncao-silva/">LinkedIn</a>
          <a href={github}>GitHub</a>
        </p>
      </div>
    </footer>
  )
}

export default function App() {
  // O navegador procura a âncora antes de o React montar a página; links como /#sobre precisam disto.
  useEffect(() => {
    document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [])

  return (
    <>
      <Abertura />
      <main className="faixa" id="projetos">
        <ProjetoFraude />
        <ProjetosEmDestaque />
        <OutrosProjetos />
        <Sobre />
      </main>
      <Contato />
    </>
  )
}
