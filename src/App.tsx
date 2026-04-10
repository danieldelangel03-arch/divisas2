import {Form} from './Components'
import './App.css'

function App() {
  return (
    <div className="container">
      <div className="container__header">
        <div className="container__eyebrow">TIPO DE CAMBIO EN VIVO</div>
        <h1 className="container__title">
          Calculadora<br />de Divisas
        </h1>
      </div>
      <Form />
      <p className="container__footer">
        Datos provistos por Frankfurter · European Central Bank
      </p>
    </div>
  )
}

export default App