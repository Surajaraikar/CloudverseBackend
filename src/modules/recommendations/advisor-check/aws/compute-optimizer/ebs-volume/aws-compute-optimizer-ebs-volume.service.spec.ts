import { AwsComputeOptimizerEBSVolumeService } from './aws-compute-optimizer-ebs-volume.service'
import { AwsRegionsEnum } from '../../../../../common/enums/aws-regions.enum'

describe('AwsComputeOptimizerEBSVolumeService', () => {
  let service: AwsComputeOptimizerEBSVolumeService

  beforeEach(async () => {
    service = new AwsComputeOptimizerEBSVolumeService()
  })

  it('should be defined', () => {
    expect(service).toBeDefined()
  })

  it('should return a list of recommendations', async () => {
    const credentials = {
      accessKeyId: '',
      secretAccessKey: '',
    }
    const result = await service.fetchEBSVolumeRecommendations(
      credentials,
      AwsRegionsEnum.VIRGINIA,
    )
    console.dir(result, { depth: null })
    expect(result).toBeDefined()
  })
})
