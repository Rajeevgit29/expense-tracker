import { useState, useEffect } from 'react'
import { fetchExchangeRates } from '../services/api'

export default function useCurrency() {
  const [rates, setRates] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchExchangeRates('INR')
      .then(setRates)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  return { rates, loading, error }
}
