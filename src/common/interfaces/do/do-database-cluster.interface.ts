export interface DoDatabaseClusterInterface {
  id: string
  name: string
  engine: string
  version: string
  connection: any
  private_connection: any
  users: any[]
  db_names: string[]
  num_nodes: number
  region: string
  status: string
  created_at: string
  maintenance_window: any
  size: string
  tags: string[]
  private_network_uuid: string
  version_end_of_life: string
  version_end_of_availability: string
}
