import { Test, TestingModule } from '@nestjs/testing'
import { SecurityService } from '@modules/security/security.service'
import { CurrencyService } from '@modules/currency/currency.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { SnapshotProductService } from './snapshot-product.service'
import { SnapshotProductModule } from './snapshot-product.module'
import { PrismaModule } from '@modules/prisma/prisma.module'

describe('Snapshot product', () => {
  let snapshotProductService: SnapshotProductService

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      imports: [RedisCacheModule, PrismaModule, SnapshotProductModule],
      providers: [SecurityService, CurrencyService],
    }).compile()

    snapshotProductService = moduleRef.get<SnapshotProductService>(
      SnapshotProductService,
    )
  })

  describe('daily cost service', () => {
    it('product cost daily', async () => {
      await snapshotProductService.syncProductDailyCost(2, false, [234])
      expect(true).toBe(true)
    })
  })
})
