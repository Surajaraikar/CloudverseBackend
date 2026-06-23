export interface CurrentUserInterface {
  id: number
  email: string
  orgId: number
  orgName: string
  accessToken: string
  correlationId: string | number
  requestId: string
}
