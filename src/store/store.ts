import { create } from "zustand"
import { devtools } from "zustand/middleware"
import type { CryptoCurrency, CryptoPrice, Pair } from "../types"
import { getCryptos, fetchCurrentCryptoPrice } from "../services/crypto_service"

type CryptoStore = {
  result: CryptoPrice
  cryptoCurrencies: CryptoCurrency[]
  loading: boolean
  fetchCryptos: () => Promise<void>
  fetchData: (pair: Pair) => Promise<void>
}

export const useCryptoStore = create<CryptoStore>()(devtools((set, get) => ({
  result: {} as CryptoPrice,
  cryptoCurrencies: [],
  loading: false,
  fetchCryptos: async () => {
    const cryptoCurrencies = await getCryptos()
    set(()=>({
      cryptoCurrencies: cryptoCurrencies
    }))
  },
  fetchData: async (pair) => {
    set(()=>({
      loading: true
    }))
    const data = await fetchCurrentCryptoPrice(pair)
    set(()=>({
      result: data, loading: false
    }))
  }
})))