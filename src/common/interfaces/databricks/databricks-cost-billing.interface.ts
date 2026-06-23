import { CurrencyUnit } from '@prisma/client'

export interface DatabricksCostBillingInterface {
  billingCycle: string
  date: Date
  amount: number
  amountInUsd: number
  currencyUnit: CurrencyUnit
}
