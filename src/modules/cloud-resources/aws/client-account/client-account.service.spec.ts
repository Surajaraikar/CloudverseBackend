/*
run this test with:
npm run test -- src/modules/cloud-resources/aws/client-account --slient=false
 */

import { Test, TestingModule } from '@nestjs/testing'
import { ClientAccountService } from './client-account.service'
import { SecurityService } from '../../../security/security.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { Integration } from '@prisma/client'
import * as console from 'console'

describe('ClientAccountService', () => {
  let accountService: ClientAccountService
  let account: Pick<Integration, 'provider' | 'credentials'>
  const arn = 'arn:aws:ses:ap-southeast-1:507480834015:identity/cloudverse.ai'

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
      ],
    }).compile()

    account = {
      provider: 'AWS',
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      },
    }

    accountService = module.get<ClientAccountService>(ClientAccountService)
  })

  it('should be defined', () => {
    expect(accountService).toBeDefined()
  })

  describe('listEnableRegions', () => {
    it('should return an array of strings', async () => {
      const regions = await accountService.listEnableRegions(account)
      console.log(regions)
      expect(regions).toBeInstanceOf(Array)
      expect(typeof regions[0]).toBe('string')
    })
  })

  it('should return a list of tags when provider is AWS', async () => {
    const tags = await accountService.listTagsByArn(account, arn)
    expect(tags).toBeInstanceOf(Array)
  })
})
