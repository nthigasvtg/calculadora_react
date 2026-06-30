import { useState } from 'react'
import FormularioIMC from './components/FormularioIMC'
import ResultadoIMC from './components/ResultadoIMC'
import TabelaClassificacao from './components/TabelaClassificacao'
import './App.css'

const classificacoes = [
  { min: 0, max: 18.4, label: 'Abaixo do peso', cor: '#2196F3' },
  { min: 18.5, max: 24.9, label: 'Peso normal', cor: '#4CAF50' },
  { min: 25.0, max: 29.9, label: 'Sobrepeso', cor: '#FF9800' },
  { min: 30.0, max: 34.9, label: 'Obesidade Grau I', cor: '#FF5722' },
  { min: 35.0, max: 39.9, label: 'Obesidade Grau II', cor: '#E91E63' },
  { min: 40.0, max: 999, label: 'Obesidade Grau III', cor: '#9C27B0' },
]

function getClassificacao(imc: number) {
  return classificacoes.find((c) => imc >= c.min && imc <= c.max) ?? classificacoes[1]
}

function App() {
  const [peso, setPeso] = useState('')
  const [altura, setAltura] = useState('')

  const pesoNum = parseFloat(peso)
  const alturaNum = parseFloat(altura)
  const imc = pesoNum > 0 && alturaNum > 0 ? pesoNum / (alturaNum * alturaNum) : null
  const classificacao = imc ? getClassificacao(imc) : null

  return (
    <div className="card">
      <h1>Calculadora de IMC</h1>

      <FormularioIMC
        peso={peso}
        altura={altura}
        onPesoChange={setPeso}
        onAlturaChange={setAltura}
      />

      {imc !== null && classificacao && (
        <>
          <ResultadoIMC imc={imc} classificacao={classificacao} />
          <TabelaClassificacao classificacoes={classificacoes} classificacaoAtual={classificacao} />
        </>
      )}
    </div>
  )
}

export default App