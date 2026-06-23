import { Test, TestingModule } from '@nestjs/testing'
import { SecurityService } from '@modules/security/security.service'
import { CurrencyService } from '@modules/currency/currency.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { PrismaModule } from '@modules/prisma/prisma.module'
import { SharedService } from './shared.service'
import { SharedModule } from './shared.module'

describe('Shared service', () => {
  let sharedService: SharedService

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      imports: [RedisCacheModule, PrismaModule, SharedModule],
      providers: [SecurityService, CurrencyService],
    }).compile()

    sharedService = moduleRef.get<SharedService>(SharedService)
  })

  describe('Shared service', () => {
    it('Shared service', async () => {
      expect(true).toBe(true)
    })
  })
})
