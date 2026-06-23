import { DoCeRegionInterface, DoCeInstanceInterface } from './index'
export interface DoCeElasticIpInterface {
  ip: string
  droplet: DoCeInstanceInterface
  region: DoCeRegionInterface
  locked: boolean
}
