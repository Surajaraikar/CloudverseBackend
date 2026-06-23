import { DoCeRegionInterface } from './index'

export interface DoApplicationInterface {
  id: string
  owner_uuid: string
  spec: any
  default_ingress: string
  created_at: string
  updated_at: string
  active_deployment: any
  cause: string
  pending_deployment: any
  progress: any
  last_deployment_created_at: string
  live_url: string
  region: DoCeRegionInterface
  tier_slug: string
  live_url_base: string
  live_domain: string
  domains: any[]
}
