import { DoCeRegionInterface } from './index'
export interface DoCeInstanceInterface {
  id: number
  name: string
  memory: number
  vcpus: number
  disk: number
  locked: boolean
  status: string
  kernel?: string
  created_at: string
  features: string[]
  backup_ids: string[]
  next_backup_window?: string
  snapshot_ids: []
  image: any
  volume_ids: string[]
  size: any
  size_slug: string
  networks: any
  region: DoCeRegionInterface
  tags: string[]
  vpc_uuid: string
}
