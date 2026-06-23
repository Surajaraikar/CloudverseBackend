import { ZonesService } from './zones.service'
import { Test, TestingModule } from '@nestjs/testing'
import { Integration } from '@prisma/client'

describe('ZonesService', function () {
  let module: TestingModule
  let zone: ZonesService
  beforeEach(async function () {
    module = await Test.createTestingModule({
      providers: [ZonesService],
    }).compile()
    zone = module.get<ZonesService>(ZonesService)
  })

  afterEach(async function () {
    await module.close()
  })

  it('should be defined', function () {
    expect(zone).toBeDefined()
  })

  describe('fetchAllFromCache', function () {
    const mockIntegration: Partial<Integration> = {
      cloudIdentity: 'ts-engineering-337304',
      credentials: null,
      provider: 'GCP',
    }
    it('should return a list of zones', async function () {
      const zones = await zone.fetchAllFromCache(mockIntegration)
      expect(zones).toEqual(1)
    })
  })
})
