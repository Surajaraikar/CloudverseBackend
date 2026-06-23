import { Subnet } from '@azure/arm-network'

export interface AzureCeSubnetInterface extends Subnet {
  location?: string
}
