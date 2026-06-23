import { GCPRecommenderInsightBase } from './gcp-recommender-insight-base.service'
import { PrismaService } from '../../prisma/prisma.service'
import { ZonesService } from '../../cloud-resources/ce/zones/zones.service'
import { GCPRecommenderInsights } from '@common/constants/recommenders.constant'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { Integration } from '@prisma/client'
import { GcpCeZonesService } from '../../cloud-resources/ce/zones/gcp/gcp.service'
import { AwsCeZoneService } from '../../cloud-resources/ce/zones/aws/aws.service'
import { RedisCacheService } from '../../redis-cache/redis-cache.service'

const userMock: CurrentUserInterface = {
  id: 0,
  email: 'test@mail.com',
  orgId: 7,
  orgName: '',
  accessToken: '',
}
const mockIntegration: Partial<Integration> = {
  cloudIdentity: 'ts-engineering-337304',
  credentials: null,
  provider: 'GCP',
}

describe('RecommendationsService', () => {
  let prisma: PrismaService
  let gcpZones: GcpCeZonesService
  let awsZones: AwsCeZoneService
  let redis: RedisCacheService
  let zones: ZonesService
  let insight: GCPRecommenderInsightBase

  beforeEach(async () => {
    prisma = new PrismaService()
    zones = new ZonesService(awsZones, gcpZones, redis)
    insight = new GCPRecommenderInsightBase(
      prisma,
      zones,
      GCPRecommenderInsights.GCPRecommenderVMInsights.CPU_USAGE,
    )
    // Mock zones
    jest.spyOn(zones, 'fetchAllFromCache').mockResolvedValue(['asia-east2-b'])
  })

  afterEach(async () => {
    await prisma.$disconnect()
  })

  it('should be defined', () => {
    expect(insight).toBeDefined()
  })

  it('should return a list of insights', async () => {
    const result = await insight.fetchAll(mockIntegration)
    console.dir(result, { depth: null })
    expect(result).toBeDefined()
  })
})
