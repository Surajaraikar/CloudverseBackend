import { SyncResultsInterface } from '../../modules/integrations/dto/sync-response.dto'

export const syncResultsInitValue: SyncResultsInterface = {
  servicesDiscovered: { count: 0, data: [] },
  servicesUpdated: { count: 0, data: [] },
  servicesDeleted: { count: 0, data: [] },
}
