import { AwsComputeOptimizerEc2InstanceService } from './aws-compute-optimizer-ec2-instance.service'

describe('AwsComputeOptimizerEc2InstanceService', () => {
  let service: AwsComputeOptimizerEc2InstanceService

  beforeEach(async () => {
    service = new AwsComputeOptimizerEc2InstanceService()
  })

  it('should be defined', () => {
    expect(service).toBeDefined()
  })

  describe('fetchEC2InstanceRecommendations', () => {
    it('should return a list of recommendations', async () => {
      const credentials = {
        accessKeyId: '',
        secretAccessKey: '',
      }
      const result = await service.fetchEC2InstanceRecommendations(
        credentials,
        'ap-southeast-1',
      )
      console.dir(result, { depth: null })
      expect(result).toBeDefined()
    })
  })
})
