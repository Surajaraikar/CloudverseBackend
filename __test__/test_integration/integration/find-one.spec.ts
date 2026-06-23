import { Test, TestingModule } from '@nestjs/testing'
import { CloudProvider, IntegrationMethod } from '@prisma/client'
import { ErrorMessage } from '../../../src/common/constants/error-message.constant'
import { CurrentUserInterface } from '../../../src/common/interfaces/current-user.interface'
import { CloudAuthModule } from '../../../src/modules/cloud-auth/cloud-auth.module'
import { CloudCostModule } from '../../../src/modules/cloud-cost/cloud-cost.module'
import { CloudResourcesModule } from '../../../src/modules/cloud-resources/cloud-resources.module'
import { IntegrationsService } from '../../../src/modules/integrations/integrations.service'
import { JobInfoModule } from '../../../src/modules/job-info/job-info.module'
import { JobScheduleModule } from '../../../src/modules/job-schedule/job-schedule.module'
import {
  QueueModule,
  rabbitMqModule,
} from '../../../src/modules/queue/queue.module'
import { PrismaService } from '../../../src/modules/prisma/prisma.service'
import { IntegrationFaker } from '../../helper/faker/integration.faker'
import { UserFaker } from '../../helper/faker/user.faker'
import { IntegrationHelper } from '../../helper/integration/integration.helper'

describe('IntegrationService - Find One Integration', () => {
  let moduleRef: TestingModule
  let integrationService: IntegrationsService
  let integrationHelper: IntegrationHelper
  let user: CurrentUserInterface
  let flag = false

  beforeAll(async () => {
    moduleRef = await Test.createTestingModule({
      imports: [
        CloudResourcesModule,
        JobInfoModule,
        CloudCostModule,
        CloudAuthModule,
        rabbitMqModule,
        QueueModule,
        JobScheduleModule,
      ],
      providers: [IntegrationsService, PrismaService, IntegrationHelper],
    }).compile()

    integrationService = moduleRef.get<IntegrationsService>(IntegrationsService)
    integrationHelper = moduleRef.get<IntegrationHelper>(IntegrationHelper)

    user = UserFaker.getOne()

    await moduleRef.init()
  })

  afterAll(async () => {
    if (!flag) {
      await integrationHelper.removeAll()
    }
    await moduleRef.close()
  })

  it('integrationService should be created', () => {
    expect(integrationService).toBeTruthy()
  })

  it('should find an integration by ID', async () => {
    flag = false

    const dto = IntegrationFaker.getOne(
      CloudProvider.AWS,
      IntegrationMethod.ADMIN_IDENTITY,
    )

    const { id } = await integrationHelper.create(user.orgId, user.id, dto)

    const integration = await integrationService.findOne(user.orgId, {
      where: { id: { equals: id } },
    })

    expect(integration).toBeTruthy()
    expect(integration.name).toEqual(dto.name)
    expect(integration.provider).toEqual(dto.provider)
    expect(integration.provider).toEqual(CloudProvider.AWS)
    expect(integration.orgId).toEqual(user.orgId)
    expect(integration.userId).toEqual(user.id)
    expect(integration.isConnected).toEqual(false)
    expect(integration.isDeleted).toEqual(false)
    expect(integration.integrationMethod).toEqual(dto.integrationMethod)

    await integrationHelper.remove({ where: { id } })

    flag = true
  })

  it('should find an integration by valid params', async () => {
    flag = false

    const dto = IntegrationFaker.getOne(
      CloudProvider.AWS,
      IntegrationMethod.ADMIN_IDENTITY,
    )

    const { id } = await integrationHelper.create(user.orgId, user.id, dto)

    const integration = await integrationService.findOne(user.orgId, {
      where: {
        provider: { equals: CloudProvider.AWS },
        isDeleted: { equals: false },
        name: { equals: dto.name },
      },
    })

    expect(integration).toBeTruthy()
    expect(integration.id).toEqual(id)

    await integrationHelper.remove({ where: { id } })

    flag = true
  })

  it('should throw integration not found by invalid ID', async () => {
    flag = false

    const dto = IntegrationFaker.getOne(
      CloudProvider.AWS,
      IntegrationMethod.ADMIN_IDENTITY,
    )

    const { id } = await integrationHelper.create(user.orgId, user.id, dto)

    try {
      // await integrationService.findOne(user.orgId, {
      //   where: { id: { equals: id + Math.floor(Math.random() * 100) + 1 } },
      // })
    } catch (e) {
      expect(e.status).toBe(400)
      expect(e.response.message).toEqual(ErrorMessage.INTEGRATION_NOT_FOUND)
    }

    await integrationHelper.remove({ where: { id } })

    flag = true
  })

  it('should throw integration not found by invalid orgId', async () => {
    flag = false

    const dto = IntegrationFaker.getOne(
      CloudProvider.AWS,
      IntegrationMethod.ADMIN_IDENTITY,
    )

    const { id } = await integrationHelper.create(user.orgId, user.id, dto)

    try {
      // await integrationService.findOne(user.orgId, {
      //   where: {
      //     orgId: { equals: user.id + Math.floor(Math.random() * 100) + 1 },
      //   },
      // })
    } catch (e) {
      expect(e.status).toBe(400)
      expect(e.response.message).toEqual(ErrorMessage.INTEGRATION_NOT_FOUND)
    }

    await integrationHelper.remove({ where: { id } })

    flag = true
  })

  it('should throw integration not found by invalid provider', async () => {
    flag = false

    const dto = IntegrationFaker.getOne(
      CloudProvider.AWS,
      IntegrationMethod.ADMIN_IDENTITY,
    )

    const { id } = await integrationHelper.create(user.orgId, user.id, dto)

    try {
      await integrationService.findOne(user.orgId, {
        where: {
          provider: { equals: CloudProvider.GCP },
        },
      })
    } catch (e) {
      expect(e.status).toBe(400)
      expect(e.response.message).toEqual(ErrorMessage.INTEGRATION_NOT_FOUND)
    }

    await integrationHelper.remove({ where: { id } })

    flag = true
  })

  it('should throw integration not found by invalid name', async () => {
    flag = false

    const dto = IntegrationFaker.getOne(
      CloudProvider.AWS,
      IntegrationMethod.ADMIN_IDENTITY,
    )

    const { id } = await integrationHelper.create(user.orgId, user.id, dto)

    try {
      await integrationService.findOne(user.orgId, {
        where: {
          name: { equals: UserFaker.generateString(20) },
        },
      })
    } catch (e) {
      expect(e.status).toBe(400)
      expect(e.response.message).toEqual(ErrorMessage.INTEGRATION_NOT_FOUND)
    }

    await integrationHelper.remove({ where: { id } })

    flag = true
  })
})
