import { SetMetadata } from '@nestjs/common'

export const PERMISSIONS_KEY = 'permissions'
export const Permissions = (scope: string, resource: string) => {
  return SetMetadata(PERMISSIONS_KEY, { scope, resource })
}
