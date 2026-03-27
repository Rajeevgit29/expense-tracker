import axios from 'axios'

const exchangeClient = axios.create({
  baseURL: 'https://api.exchangerate-api.com/v4/latest',
  timeout: 8000,
})

export const fetchExchangeRates = async (base = 'INR') => {
  const { data } = await exchangeClient.get(`/${base}`)
  return data.rates
}
