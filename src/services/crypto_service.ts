import { CryptoCurrenciesResponseSchema, CryptoPriceSchema } from "../schema/crypto-schema"
import type { Pair } from "../types"

export async function getCryptos() {
  const quantity = 10
  const url = `https://data-api.coindesk.com/asset/v1/top/list?page=1&page_size=${quantity}&sort_by=CIRCULATING_MKT_CAP_USD&sort_direction=DESC&groups=ID,BASIC,SUPPLY,PRICE,MKT_CAP,VOLUME,CHANGE,TOPLIST_RANK&toplist_quote_asset=USD`
  try {
    return await fetch(url)
    .then(res => {
      if (!res.ok) throw new Error("HTTP error: " + res.status)
        return res.json()
    })
    .then(data => {
      const { Data: { LIST } } = data
      const result = CryptoCurrenciesResponseSchema.safeParse(LIST)
      if (result.success) {
        return result.data
      }
    })
  } catch (error) {
    console.log(error)
  }
}

export async function fetchCurrentCryptoPrice(pair: Pair){
  const url = `https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${pair.cryptocurrency}&tsyms=${pair.currency}`
  try {
    return await fetch(url)
    .then(res => {
      if (!res.ok) throw new Error("HTTP error: " + res.status)
      return res.json()
    })
    .then(data => {
      const { DISPLAY } = data
      const result = CryptoPriceSchema.safeParse(DISPLAY[pair.cryptocurrency][pair.currency])
      if (result.success) {
        return result.data
      }
    })
  } catch (error) {
    console.log(error)
  }
}