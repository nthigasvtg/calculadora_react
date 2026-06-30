type Classificacao = {
  min: number
  max: number
  label: string
  cor: string
}

type Props = {
  imc: number
  classificacao: Classificacao
}

const ResultadoIMC = ({ imc, classificacao }: Props) => {
  return (
    <div className="resultado">
      <div className="imc-valor" style={{ color: classificacao.cor }}>
        {imc.toFixed(2)}
      </div>
      <div className="classificacao" style={{ color: classificacao.cor }}>
        {classificacao.label}
      </div>
    </div>
  )
}

export default ResultadoIMC