export interface CloudApiMethodsInterface<T> {
  fetchAll(...args: any): Promise<T[] | CloudDataResponseInterface<T>>
}

export interface CloudDataResponseInterface<T> {
  cloudData: T[]
  regions?: string[]
  syncStatus?: string
}
