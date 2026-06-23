export interface DoInvoicesInterface {
  invoices: [DoInvoiceInfoInterface]
  invoice_preview: DoInvoiceInfoInterface
  meta?: object
}

export interface DoInvoiceInfoInterface {
  invoice_uuid: string
  amount: string
  invoice_period: string
  updated_at?: string
}

export interface DoCostMonthlyInterface {
  product: string
  resource_id?: string
  resource_uuid?: string
  description: string
  amount: string
  duration: string
  duration_unit: string
  start_time: string
  end_time: string
  project_name: string
  category: string
  period?: string
}
