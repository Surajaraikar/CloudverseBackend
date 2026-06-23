export interface DoCeFirewallInterface {
  id: string
  name: string
  status: string
  inbound_rules: any
  outbound_rules: any
  created_at: string
  droplet_ids: number[]
  tags: string[]
  pending_changes: any[]
}
