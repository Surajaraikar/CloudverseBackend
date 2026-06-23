/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/cloudformation/cloudformation-stack/cloudformation-stack.service.spec.ts --slient=false
 */

import { Test, TestingModule } from '@nestjs/testing'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import { CloudFormationStackService } from '@modules/cloud-resources/aws/cloudformation/cloudformation-stack/cloudformation-stack.service'

describe('Cloud Formation Stack', () => {
  let cloudFormationStackService: CloudFormationStackService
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
        CloudFormationStackService,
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

    cloudFormationStackService = new CloudFormationStackService(
      clientAccountService,
      securityService,
    )
  })

  it('should be defined', () => {
    expect(cloudFormationStackService).toBeDefined()
  })

  it('should list cloudformation stacks', async () => {
    const result = await cloudFormationStackService.listLookupStacks(account, 1)
    expect(result.cloudData).toBeDefined()
    expect(result.cloudData.length).toBeGreaterThan(0)
  })
})
