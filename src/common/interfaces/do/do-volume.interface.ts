import { DoCeRegionInterface } from './index'
export interface DoCeVolumeInterface {
  id: string
  name: string
  created_at: string
  description: string
  droplet_ids: string[]
  region: DoCeRegionInterface
  size_gigabytes: number
  filesystem_type: string
  filesystem_label: string
  tags: string[]
}
