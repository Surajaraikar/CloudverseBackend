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

describe('IntegrationService - Create Integration', () => {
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

  it('should create integration successfully [AWS - Admin method]', async () => {
    flag = false
    const dto = IntegrationFaker.getOne(
      CloudProvider.AWS,
      IntegrationMethod.ADMIN_IDENTITY,
    )
    const {
      id,
      name,
      provider,
      orgId,
      userId,
      integrationMethod,
      variant,
      credentials,
      isConnected,
      isDeleted,
    } = await integrationService.createAndAutoDiscovery(
      user.orgId,
      user.id,
      dto,
    )

    const checker = await integrationHelper.findUnique({
      where: {
        id,
      },
    })

    expect(checker).toBeTruthy()
    expect(name).toEqual(checker.name)
    expect(provider).toEqual(checker.provider)
    expect(provider).toEqual(CloudProvider.AWS)
    expect(orgId).toEqual(checker.orgId)
    expect(orgId).toEqual(user.orgId)
    expect(userId).toEqual(checker.userId)
    expect(userId).toEqual(user.id)
    expect(variant).toEqual(checker.variant)
    expect(credentials).toEqual(checker.credentials)
    expect(isConnected).toEqual(checker.isConnected)
    expect(isConnected).toEqual(false)
    expect(isDeleted).toEqual(checker.isDeleted)
    expect(integrationMethod).toEqual(checker.integrationMethod)
    expect(integrationMethod).toEqual(IntegrationMethod.ADMIN_IDENTITY)

    await integrationHelper.remove({ where: { id } })

    flag = true
  })

  it('should create integration successfully [GCP - Admin method]', async () => {
    flag = false
    const dto = IntegrationFaker.getOne(
      CloudProvider.GCP,
      IntegrationMethod.ADMIN_IDENTITY,
    )
    const {
      id,
      name,
      provider,
      orgId,
      userId,
      integrationMethod,
      variant,
      credentials,
      isConnected,
      isDeleted,
    } = await integrationService.createAndAutoDiscovery(
      user.orgId,
      user.id,
      dto,
    )

    const checker = await integrationHelper.findUnique({
      where: {
        id,
      },
    })

    expect(checker).toBeTruthy()
    expect(name).toEqual(checker.name)
    expect(provider).toEqual(checker.provider)
    expect(provider).toEqual(CloudProvider.GCP)
    expect(orgId).toEqual(checker.orgId)
    expect(orgId).toEqual(user.orgId)
    expect(userId).toEqual(checker.userId)
    expect(userId).toEqual(user.id)
    expect(variant).toEqual(checker.variant)
    expect(credentials).toEqual(checker.credentials)
    expect(isConnected).toEqual(checker.isConnected)
    expect(isConnected).toEqual(false)
    expect(isDeleted).toEqual(checker.isDeleted)
    expect(integrationMethod).toEqual(checker.integrationMethod)
    expect(integrationMethod).toEqual(IntegrationMethod.ADMIN_IDENTITY)

    await integrationHelper.remove({ where: { id } })

    flag = true
  })

  it('should create integration successfully [DO - Admin method]', async () => {
    flag = false
    const dto = IntegrationFaker.getOne(
      CloudProvider.DO,
      IntegrationMethod.ADMIN_IDENTITY,
    )
    const {
      id,
      name,
      provider,
      orgId,
      userId,
      integrationMethod,
      variant,
      credentials,
      isConnected,
      isDeleted,
    } = await integrationService.createAndAutoDiscovery(
      user.orgId,
      user.id,
      dto,
    )

    const checker = await integrationHelper.findUnique({
      where: {
        id,
      },
    })

    expect(checker).toBeTruthy()
    expect(name).toEqual(checker.name)
    expect(provider).toEqual(checker.provider)
    expect(provider).toEqual(CloudProvider.DO)
    expect(orgId).toEqual(checker.orgId)
    expect(orgId).toEqual(user.orgId)
    expect(userId).toEqual(checker.userId)
    expect(userId).toEqual(user.id)
    expect(variant).toEqual(checker.variant)
    expect(credentials).toEqual(checker.credentials)
    expect(isConnected).toEqual(checker.isConnected)
    expect(isConnected).toEqual(false)
    expect(isDeleted).toEqual(checker.isDeleted)
    expect(integrationMethod).toEqual(checker.integrationMethod)
    expect(integrationMethod).toEqual(IntegrationMethod.ADMIN_IDENTITY)

    await integrationHelper.remove({ where: { id } })

    flag = true
  })

  it('should create integration successfully [AWS - User method]', async () => {
    flag = false
    const dto = IntegrationFaker.getOne(
      CloudProvider.AWS,
      IntegrationMethod.USER_IDENTITY,
    )
    const {
      id,
      name,
      provider,
      orgId,
      userId,
      integrationMethod,
      variant,
      credentials,
      isConnected,
      isDeleted,
      cloudIdentity,
    } = await integrationService.createAndAutoDiscovery(
      user.orgId,
      user.id,
      dto,
    )

    const checker = await integrationHelper.findUnique({
      where: {
        id,
      },
    })

    expect(checker).toBeTruthy()
    expect(name).toEqual(checker.name)
    expect(provider).toEqual(checker.provider)
    expect(provider).toEqual(CloudProvider.AWS)
    expect(orgId).toEqual(checker.orgId)
    expect(orgId).toEqual(user.orgId)
    expect(userId).toEqual(checker.userId)
    expect(userId).toEqual(user.id)
    expect(variant).toEqual(checker.variant)
    expect(credentials).toEqual(checker.credentials)
    expect(isConnected).toEqual(checker.isConnected)
    expect(isConnected).toEqual(false)
    expect(isDeleted).toEqual(checker.isDeleted)
    expect(integrationMethod).toEqual(checker.integrationMethod)
    expect(integrationMethod).toEqual(IntegrationMethod.USER_IDENTITY)
    expect(cloudIdentity).toBeTruthy()

    await integrationHelper.remove({ where: { id } })

    flag = true
  })

  it('should create integration successfully [GCP - User method]', async () => {
    flag = false
    const dto = IntegrationFaker.getOne(
      CloudProvider.GCP,
      IntegrationMethod.USER_IDENTITY,
    )
    const {
      id,
      name,
      provider,
      orgId,
      userId,
      integrationMethod,
      variant,
      credentials,
      isConnected,
      isDeleted,
      cloudIdentity,
    } = await integrationService.createAndAutoDiscovery(
      user.orgId,
      user.id,
      dto,
    )

    const checker = await integrationHelper.findUnique({
      where: {
        id,
      },
    })

    expect(checker).toBeTruthy()
    expect(name).toEqual(checker.name)
    expect(provider).toEqual(checker.provider)
    expect(provider).toEqual(CloudProvider.GCP)
    expect(orgId).toEqual(checker.orgId)
    expect(orgId).toEqual(user.orgId)
    expect(userId).toEqual(checker.userId)
    expect(userId).toEqual(user.id)
    expect(variant).toEqual(checker.variant)
    expect(credentials).toEqual(checker.credentials)
    expect(isConnected).toEqual(checker.isConnected)
    expect(isConnected).toEqual(false)
    expect(isDeleted).toEqual(checker.isDeleted)
    expect(integrationMethod).toEqual(checker.integrationMethod)
    expect(integrationMethod).toEqual(IntegrationMethod.USER_IDENTITY)
    expect(cloudIdentity).toBeTruthy()

    await integrationHelper.remove({ where: { id } })

    flag = true
  })

  it('should create integration successfully [DO - User method]', async () => {
    flag = false
    const dto = IntegrationFaker.getOne(
      CloudProvider.DO,
      IntegrationMethod.USER_IDENTITY,
    )
    const {
      id,
      name,
      provider,
      orgId,
      userId,
      integrationMethod,
      variant,
      credentials,
      isConnected,
      isDeleted,
      cloudIdentity,
    } = await integrationService.createAndAutoDiscovery(
      user.orgId,
      user.id,
      dto,
    )

    const checker = await integrationHelper.findUnique({
      where: {
        id,
      },
    })

    expect(checker).toBeTruthy()
    expect(name).toEqual(checker.name)
    expect(provider).toEqual(checker.provider)
    expect(provider).toEqual(CloudProvider.DO)
    expect(orgId).toEqual(checker.orgId)
    expect(orgId).toEqual(user.orgId)
    expect(userId).toEqual(checker.userId)
    expect(userId).toEqual(user.id)
    expect(variant).toEqual(checker.variant)
    expect(credentials).toEqual(checker.credentials)
    expect(isConnected).toEqual(checker.isConnected)
    expect(isConnected).toEqual(false)
    expect(isDeleted).toEqual(checker.isDeleted)
    expect(integrationMethod).toEqual(checker.integrationMethod)
    expect(integrationMethod).toEqual(IntegrationMethod.USER_IDENTITY)
    expect(cloudIdentity).toBeTruthy()

    await integrationHelper.remove({ where: { id } })

    flag = true
  })

  it('should throw integration already exists [AWS - User method]', async () => {
    flag = false
    const dto = IntegrationFaker.getOne(
      CloudProvider.AWS,
      IntegrationMethod.USER_IDENTITY,
    )

    const { id } = await integrationHelper.create(user.orgId, user.id, dto)

    try {
      await integrationService.createAndAutoDiscovery(
        user.orgId,
        user.id,
        IntegrationFaker.getOne(
          CloudProvider.AWS,
          IntegrationMethod.USER_IDENTITY,
        ),
      )
    } catch (e) {
      expect(e.status).toBe(400)
      expect(e.response.message).toEqual(
        ErrorMessage.INTEGRATION_ALREADY_EXISTS,
      )
    }

    await integrationHelper.remove({ where: { id } })

    flag = true
  })

  it('should throw integration already exists [GCP - User method]', async () => {
    flag = false
    const dto = IntegrationFaker.getOne(
      CloudProvider.GCP,
      IntegrationMethod.USER_IDENTITY,
    )

    const { id } = await integrationHelper.create(user.orgId, user.id, dto)

    try {
      await integrationService.createAndAutoDiscovery(
        user.orgId,
        user.id,
        IntegrationFaker.getOne(
          CloudProvider.GCP,
          IntegrationMethod.USER_IDENTITY,
        ),
      )
    } catch (e) {
      expect(e.status).toBe(400)
      expect(e.response.message).toEqual(
        ErrorMessage.INTEGRATION_ALREADY_EXISTS,
      )
    }

    await integrationHelper.remove({ where: { id } })

    flag = true
  })

  it('should throw integration already exists [DO - User method]', async () => {
    flag = false
    const dto = IntegrationFaker.getOne(
      CloudProvider.DO,
      IntegrationMethod.USER_IDENTITY,
    )

    const { id } = await integrationHelper.create(user.orgId, user.id, dto)

    try {
      await integrationService.createAndAutoDiscovery(
        user.orgId,
        user.id,
        IntegrationFaker.getOne(
          CloudProvider.DO,
          IntegrationMethod.USER_IDENTITY,
        ),
      )
    } catch (e) {
      expect(e.status).toBe(400)
      expect(e.response.message).toEqual(
        ErrorMessage.INTEGRATION_ALREADY_EXISTS,
      )
    }

    await integrationHelper.remove({ where: { id } })

    flag = true
  })
})
