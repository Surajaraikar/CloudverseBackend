import AwsTrustedAdvisorService from './aws-trusted-advisor.service'

describe('AwsTrustedAdvisorService', () => {
  let service: AwsTrustedAdvisorService

  beforeEach(async () => {
    service = new AwsTrustedAdvisorService()
  })

  it('should be defined', () => {
    expect(service).toBeDefined()
  })

  it('should return a list of recommendations', async () => {
    const credentials = {
      accessKeyId: process.env.ACCESS_KEY_ID,
      secretAccessKey: process.env.SECRET_ACCESS_KEY,
    }
    const result = await service.describeTrustedAdvisorChecks(credentials)
    expect(result).toBeDefined()
  })
})
