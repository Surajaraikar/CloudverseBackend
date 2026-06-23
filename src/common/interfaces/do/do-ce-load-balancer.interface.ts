import { DoCeRegionInterface } from './index'

export interface DoCeLoadBalancerInterface {
  id: string
  ip: string
  name: string
  tag: string
  status: string
  created_at: string
  size: string
  size_unit: number
  region: DoCeRegionInterface
  project_id: string
  vpc_uuid: string
  algorithm: string
  droplet_ids: number[]
}
