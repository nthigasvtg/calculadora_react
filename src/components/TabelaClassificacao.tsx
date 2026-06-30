type Classificacao = {
  min: number
  max: number
  label: string
  cor: string
}

type Props = {
  classificacoes: Classificacao[]
  classificacaoAtual: Classificacao
}

const TabelaClassificacao = ({ classificacoes, classificacaoAtual }: Props) => {
  return (
    <table>
      <thead>
        <tr>
          <th>IMC</th>
          <th>Classificação</th>
        </tr>
      </thead>
      <tbody>
        {classificacoes.map((c) => (
          <tr key={c.label} className={classificacaoAtual.label === c.label ? 'ativo' : ''}>
            <td>
              {c.min === 0 ? '< 18.5' : c.max === 999 ? '≥ 40' : `${c.min} – ${c.max}`}
            </td>
            <td>{c.label}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default TabelaClassificacao