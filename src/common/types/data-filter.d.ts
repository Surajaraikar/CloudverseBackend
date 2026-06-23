export type DataFilterValueType =
  | string
  | number
  | boolean
  | string[]
  | {
      [key: string]: string | number | boolean | string[]
    }

export type DataFilterType = {
  label: string
  value: DataFilterValueType
  type?: string
  variant?: any
}
