export type ProductCategoryCost = {
  compute: number
  network: number
  storage: number
  paas: number
  rest: number
  total: number
}

export type RawProductCategoryCost = {
  category: 'COMPUTE' | 'NETWORK' | 'STORAGE' | 'PAAS' | 'REST'
  cost: number
}
