import { useState } from "react"
import { currencies } from "../data"
import { useCryptoStore } from "../store/store"
import type { Pair } from "../types"
import ErrorMessage from "./ErrorMessage"

type CriptoSearchFormProps = {
  
}

export default function CriptoSearchForm({}:CriptoSearchFormProps) {

  const { cryptoCurrencies, fetchData } = useCryptoStore()

  const [pair, setPair] = useState<Pair>({
    currency: "",
    cryptocurrency: ""
  })

  const [error, setError] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPair({...pair, [e.target.name]: e.target.value})
    setError("")
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (Object.values(pair).includes("")) {
      setError("Todos los campos son obligatorios.")
      return
    }
    setError("")
    fetchData(pair)
  }

  return (
    <>
      <form
        className="form"
        onSubmit={handleSubmit}
      >
        {error && <ErrorMessage>{error}</ErrorMessage>}
        <div className="field">
          <label
            htmlFor="currency"
          >Moneda:</label>
          <select
            name="currency"
            id="currency"
            value={pair.currency}
            onChange={handleChange}
          >
            <option value="">-- Seleccione --</option>
            {currencies.map(c => (
              <option
                key={c.code}
                value={c.code}
              >{c.name}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label
            htmlFor="cryptocurrency"
          >Criptomoneda:</label>
          <select
            name="cryptocurrency"
            id="cryptocurrency"
            value={pair.cryptocurrency}
            onChange={handleChange}
          >
            <option value="">-- Seleccione --</option>
            {cryptoCurrencies.map(cc => (
              <option
                key={cc.SYMBOL}
                value={cc.SYMBOL}
              >{cc.NAME}</option>
            ))}
          </select>
        </div>
        <input
          type="submit"
          value="Cotizar"
        />
      </form>
    </>
  )
}