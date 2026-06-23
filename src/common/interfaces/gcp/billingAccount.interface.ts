import { GcpProjectInterface } from './project.interface'

export interface GcpBillingAccountInterface {
  billingAccountId: string
  billingAccountName: string
  projects: GcpProjectInterface[]
  name?: string
  subAccounts?: GcpBillingAccountInterface[]
  errorMessage?: string
}
