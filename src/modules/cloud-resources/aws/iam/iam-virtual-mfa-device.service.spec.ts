/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/iam/iam-virtual-mfa-device.service.spec.ts
*/

import { Test, TestingModule } from '@nestjs/testing'
import { SecurityService } from '../../../security/security.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { IAMVirtualMfaDeviceService } from '@modules/cloud-resources/aws/iam/iam-virtual-mfa-device.service'

describe('IAM Virtual MFA Device', () => {
  let iamVirtualMfaDeviceService: IAMVirtualMfaDeviceService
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
        IAMVirtualMfaDeviceService,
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

    iamVirtualMfaDeviceService = new IAMVirtualMfaDeviceService(
      clientAccountService,
      securityService,
    )
  })

  it('should return an array of strings', async () => {
    const jobInfoId = 4341
    const functions = await iamVirtualMfaDeviceService.listVirtualMFADevice(
      account,
      jobInfoId,
    )

    expect(functions.cloudData).toBeInstanceOf(Array)
    expect(functions.syncStatus).toBe('SUCCESS')
    expect(functions.regions).toBeInstanceOf(Array)
    expect(functions.regions.length).toBeGreaterThan(0)
  })
})
