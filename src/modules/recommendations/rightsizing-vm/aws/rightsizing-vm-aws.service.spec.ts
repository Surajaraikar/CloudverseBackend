import { AwsRightsizingVmRecommendationService } from './rightsizing-vm-aws.service'
import { Integration } from '../../../integrations/entities/integration.entity'

describe('RightsizingVmAwsService', () => {
  let service: AwsRightsizingVmRecommendationService
  beforeEach(async () => {
    service = new AwsRightsizingVmRecommendationService()
  })
  // it('should be defined', () => {
  //   expect(service).toBeDefined()
  // })

  it('should be defined', async () => {
    const credentials = {
      accessKeyId: '',
      secretAccessKey: '',
    }

    const integration: Integration = {
      cloudIdentity: '',
      createdAt: undefined,
      id: 0,
      integrationMethod: undefined,
      isConnected: false,
      isDeleted: false,
      lastConnectionTriggeredAt: undefined,
      lastSyncedTime: undefined,
      message: '',
      name: '',
      orgId: 0,
      provider: undefined,
      status: undefined,
      updatedAt: undefined,
      updatedBy: 0,
      userId: 0,
      variant: undefined,
      credentials,
    }
    await service.fetchAll(integration)
  })
})
