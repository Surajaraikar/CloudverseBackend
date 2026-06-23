/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/cloudformation/cloudformation-stackset/cloudformation-stackset.service.spec.ts --slient=false
 */

import { Test, TestingModule } from '@nestjs/testing'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import { CloudFormationStackSetService } from '@modules/cloud-resources/aws/cloudformation/cloudformation-stackset/cloudformation-stackset.service'

describe('Cloud Formation StackSet', () => {
  let cloudFormationStackSetService: CloudFormationStackSetService
  let account: any

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [RedisCacheModule],
      providers: [
        {
          provide: SecurityService,
          useValue: {
            decrypt: jest.fn().mockImplementation((data) => data),
          },
        },
        ClientAccountService,
        CloudFormationStackSetService,
      ],
    }).compile()

    account = {
      provider: 'AWS',
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      },
    }

    const securityService = module.get<SecurityService>(SecurityService)
    const clientAccountService = new ClientAccountService(securityService)

    cloudFormationStackSetService = new CloudFormationStackSetService(
      clientAccountService,
      securityService,
    )
  })

  it('should be defined', () => {
    expect(cloudFormationStackSetService).toBeDefined()
  })

  it('should list cloudformation stacks set', async () => {
    const result = await cloudFormationStackSetService.listLookupStackSets(
      account,
      1,
    )
    expect(result.cloudData).toBeDefined()
    expect(result.cloudData.length).toBeGreaterThan(0)
  })
})
