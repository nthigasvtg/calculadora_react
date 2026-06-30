type Props = {
  peso: string
  altura: string
  onPesoChange: (valor: string) => void
  onAlturaChange: (valor: string) => void
}

const FormularioIMC = ({ peso, altura, onPesoChange, onAlturaChange }: Props) => {
  return (
    <div className="formulario">
      <label>Peso (kg)</label>
      <input
        type="number"
        placeholder="Ex: 70"
        value={peso}
        onChange={(e) => onPesoChange(e.target.value)}
      />

      <label>Altura (m)</label>
      <input
        type="number"
        placeholder="Ex: 1.75"
        value={altura}
        onChange={(e) => onAlturaChange(e.target.value)}
      />
    </div>
  )
}

export default FormularioIMC