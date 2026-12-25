import { useState } from 'react'

// % da fraude capturada a cada 10% da fila (query 6 do projeto de fraude)
const captura = [0, 43, 60, 70, 74, 77, 78, 79, 85, 94, 100]
const pontos = captura.map((v, i) => [40 + i * 51, 260 - v * 2.5])
const caminho = n => 'M' + pontos.slice(0, n + 1).map(p => p.join(' ')).join('L')

function Resultado({ i }) {
  if (i === 0) return 'Sem revisar nenhuma compra, todas as fraudes escapam.'
  if (i === 10) return <>Revisando <strong>todas</strong> as compras, encontro <strong>100%</strong> das fraudes, com o maior custo possível.</>
  return <>Revisando os <strong>{i * 10}%</strong> de maior score, encontro <strong>{captura[i]}%</strong> das fraudes. Escapam {100 - captura[i]}%.</>
}

export default function CurvaDeFraude() {
  const [fila, setFila] = useState(30)
  const i = fila / 10
  const [x, y] = pontos[i]

  return (
    <div className="curva">
      <h2 id="pergunta">Quantas compras revisar para achar as fraudes?</h2>
      <svg viewBox="0 0 560 300" aria-hidden="true">
        <path d="M40 260H550M40 10V260" stroke="#18234A" strokeWidth="1.5" fill="none" />
        <path d="M40 260L550 10" stroke="#18234A" strokeWidth="1.5" strokeDasharray="5 6" fill="none" />
        <text x="352" y="150">revisão ao acaso</text>
        <path d={`${caminho(i)}L${x} 260Z`} fill="#18234A" fillOpacity=".14" />
        <path d={caminho(10)} fill="none" stroke="#18234A" strokeWidth="4" strokeLinejoin="round" />
        <circle cx={x} cy={y} r="9" fill="#18234A" stroke="#F8C62F" strokeWidth="3" />
        <text x="40" y="288">0%</text>
        <text x="295" y="288" textAnchor="middle">compras revisadas</text>
        <text x="550" y="288" textAnchor="end">100%</text>
      </svg>
      <input
        id="fila" type="range" min="0" max="100" step="10"
        value={fila} onChange={e => setFila(Number(e.target.value))}
        aria-labelledby="pergunta" aria-describedby="fonte" aria-valuetext={`${fila}% das compras revisadas`}
      />
      <output htmlFor="fila"><Resultado i={i} /></output>
      <p className="fonte" id="fonte">Arraste para testar. Resultado do meu projeto com 150 mil transações.</p>
    </div>
  )
}
