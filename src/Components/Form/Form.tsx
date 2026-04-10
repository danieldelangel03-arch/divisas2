import { useState } from 'react'
import { useDivisas } from '../../Hooks'
import './Form.css'

const Form = () => {
  const divisas = useDivisas()
  // traemos las tasas de cambio usando nuestro custom hook

  const [valor, setValor] = useState<number>(1)
  // estado para el valor que el usuario quiere convertir

  const [monedaDestino, setMonedaDestino] = useState<string>('MXN')
  // estado para la moneda a la que se quiere convertir

  // calculamos el resultado multiplicando el valor por la tasa de cambio
  const resultado =
    divisas && divisas.rates[monedaDestino]
      ? (valor * divisas.rates[monedaDestino]).toFixed(2)
      : null

  return (
    <div className="form-card">

      {/* Input: precio en dolar */}
      <div className="form-group">
        <label className="form-label" htmlFor="input-valor">
          Precio en dólar (USD)
        </label>
        <input
          id="input-valor"
          className="form-input"
          type="number"
          value={valor}
          onChange={e => setValor(Number(e.target.value))}
          // onchange: actualiza el valor cada vez que el usuario escribe
          placeholder="0.00"
          min={0}
        />
      </div>

      {/* Select: precio en mxn / moneda destino */}
      <div className="form-group">
        <label className="form-label" htmlFor="input-conv">
          Convertir a
        </label>
        <select
          id="input-conv"
          className="form-select"
          value={monedaDestino}
          onChange={e => setMonedaDestino(e.target.value)}
          // onchange: actualiza la moneda destino cuando el usuario elige una opción
        >
          {divisas
            ? Object.keys(divisas.rates).map(code => (
                <option key={code} value={code}>
                  {code}
                </option>
              ))
            : <option>Cargando...</option>
          }
        </select>
      </div>

      {/* Precio convertido */}
      {resultado && (
        <div className="form-result">
          <p className="form-result__label">Precio convertido a {monedaDestino}</p>
          <p className="form-result__value">
            {valor} USD × {divisas?.rates[monedaDestino].toFixed(4)} = <strong>{resultado} {monedaDestino}</strong>
          </p>
          {divisas && (
            <p className="form-result__date">Actualizado: {divisas.date}</p>
          )}
        </div>
      )}
    </div>
  )
}

export default Form