import { Test, TestingModule } from '@nestjs/testing'
import { SecurityService } from '@modules/security/security.service'
import { CurrencyService } from '@modules/currency/currency.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { SnapshotCommonServiceService } from './snapshot-common-service.service'
import { SnapshotCommonServiceModule } from './snapshot-common-service.module'
import { PrismaModule } from '@modules/prisma/prisma.module'

describe('Snapshot common service', () => {
  let snapshotCommonServiceService: SnapshotCommonServiceService

  beforeAll(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      imports: [RedisCacheModule, PrismaModule, SnapshotCommonServiceModule],
      providers: [SecurityService, CurrencyService],
    }).compile()

    snapshotCommonServiceService = moduleRef.get<SnapshotCommonServiceService>(
      SnapshotCommonServiceService,
    )
  })

  describe('daily cost service', () => {
    it('common service cost daily', async () => {
      await snapshotCommonServiceService.syncCommonServiceDailyCost(2, true, [
        82,
      ])
      expect(true).toBe(true)
    })
  })
})
