import { useEffect, useState } from 'react'
// useEffect: hook para efectos secundarios, como peticiones a una API
// useState: hook para manejar el estado en nuestros componentes

import type { Divisas } from '../Types'
// importamos el tipo Divisas para que TypeScript nos ayude con los tipos de datos

const useDivisas = () => {
  // useDivisas: custom hook que se encarga de traer las tasas de cambio de la API y guardarlas en el estado

  const [divisas, setDivisas] = useState<Divisas | null>(null)
  // definimos el estado divisas que guarda la respuesta de la API
  // y setDivisas para actualizar ese estado

  // traerDivisas es la función que hace la petición a la API
  const traerDivisas = async () => {
    try {
      const response = await fetch('https://api.frankfurter.dev/v1/latest?base=USD')
      // hacemos la petición a la API de Frankfurter con USD como base
      
      const data = await response.json()
      // convertimos la respuesta a un objeto que podamos usar

      const listadoReal: Divisas = {
        base: data.base,
        date: data.date,
        rates: data.rates,
        // guardamos la base, la fecha y las tasas de cambio
      }

      setDivisas(listadoReal)
      // actualizamos el estado con los datos que trajimos de la API

    } catch (error) {
      // manejamos el error en caso de no poder traer los datos de la API
      console.error('Error al traer los datos', error)
    }
  }

  // useEffect actúa como disparador o trigger
  // activa la función traerDivisas cuando el componente se monta
  useEffect(() => {
    traerDivisas()
  }, [])
  // el [] hace que solo se ejecute una vez, al montar el componente

  return divisas
}

export default useDivisas