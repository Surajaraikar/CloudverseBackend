export interface ConversionRates {
  [currency: string]: number
}

export interface ExchangeRateRecord {
  currency_code: string
  exchange_rate: number
  date: Date
  created_at: Date
  updated_at: Date
}
