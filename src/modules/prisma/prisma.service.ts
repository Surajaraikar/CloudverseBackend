/* eslint-disable @typescript-eslint/no-this-alias */
import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common'
import { Prisma, PrismaClient } from '@prisma/client'
import {
  PrismaClientInitializationError,
  PrismaClientKnownRequestError,
  PrismaClientRustPanicError,
  PrismaClientUnknownRequestError,
} from '@prisma/client/runtime/library'

import { Integration } from '../../@generated/prisma-nestjs-graphql/integration/integration.model'
import { IntegrationStatus } from '../../@generated/prisma-nestjs-graphql/prisma/integration-status.enum'
import { PRISMA_ACTION } from '../../common/constants/prisma.action.constant'
import { PRISMA_MODEL } from '../../common/constants/prisma.model.constant'
import { CipherData } from '../../common/types/cipher-credentials'
import { SecurityService } from '../security/security.service'
import { LogLevel, PRISMA_CLIENT_OPTIONS } from '../../prisma.config'
import { CurrencyService } from '../currency/currency.service'
import { minimatch } from 'minimatch'
import { ConfigService } from '@nestjs/config'
import { Config } from '@configs/configuration'
import { ENV_DEPLOY } from '@common/enums/utils.enum'

// Add model here if you want to encrypt their variants
// Using set here to make sure no duplicate and fast lookup
const VARIANT_ENCRYPTING_MODELS = new Set([
  PRISMA_MODEL.INTEGRATION,
  // PRISMA_MODEL.RESOURCE_DATA,
  PRISMA_MODEL.CONTAINER,
  PRISMA_MODEL.CONTAINER_NODE,
  PRISMA_MODEL.CONTAINER_NAMESPACE,
  PRISMA_MODEL.CONTAINER_POD,
])

const VARIANT_DECRYPTING_MODELS = new Set([
  PRISMA_MODEL.INTEGRATION,
  PRISMA_MODEL.RESOURCE_DATA,
  PRISMA_MODEL.CONTAINER,
  PRISMA_MODEL.CONTAINER_NODE,
  PRISMA_MODEL.CONTAINER_NAMESPACE,
  PRISMA_MODEL.CONTAINER_POD,
])

@Injectable()
export class PrismaService
  extends PrismaClient<Prisma.PrismaClientOptions, LogLevel>
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(PrismaService.name)
  private prismaMasterDb: PrismaClient
  private prismaSlaveDb: PrismaClient

  constructor(
    private readonly securityService: SecurityService,
    private readonly currencyService: CurrencyService,
    private readonly configService: ConfigService,
  ) {
    super({ ...PRISMA_CLIENT_OPTIONS })

    this.prismaMasterDb = new PrismaClient({
      datasources: {
        db: {
          url: this.configService.get<Config>(
            'DATABASE_URL',
          ) as unknown as string,
        },
      },
    })

    this.prismaSlaveDb = new PrismaClient({
      datasources: {
        db: {
          url: this.configService.get<Config>(
            'DATABASE_URL_REPLICA',
          ) as unknown as string,
        },
      },
    })
    this.$use(this.credentialsSavingMiddleware())
    this.$use(this.variantReadingMiddleware())
    this.$use(this.variantSavingMiddleware())
    this.$use(this.costDailySavingMiddleware())
    this.$use(this.recommendationMiddleware())
    this.$use(this.conditionalPrismaOperationMiddleware())
  }

  withExtension() {
    const logger = this.logger
    const prisma = this.prismaSlaveDb
    const _this = this

    return prisma.$extends({
      query: {
        resourceData: {
          async findMany({ args, query }) {
            const { skip, take, select } = args

            // If pagination is defined, proceed as normal
            if (typeof skip === 'number' && typeof take === 'number') {
              const result = await query(args)
              // Only decrypt if variant is selected
              if (select?.variant || select === undefined) {
                return Promise.all(
                  result.map(async (data) => {
                    data.variant = await _this.decryptData(data?.variant)
                    return data
                  }),
                )
              }
              return result
            }

            // Chunked pagination mode
            const CHUNK_SIZE = Number(process.env.PRISMA_CHUNK_SIZE || 50000)
            const totalCount = await prisma.resourceData.count({
              where: args.where,
            })
            const result = []

            for (let offset = 0; offset < totalCount; offset += CHUNK_SIZE) {
              result.push(() =>
                query({
                  ...args,
                  skip: offset,
                  take: CHUNK_SIZE,
                }),
              )
            }

            const finalResult = []
            const PROMISE_CHUNK_SIZE = Number(
              process.env.PROMISE_CHUNK_SIZE || 3,
            )

            try {
              for (let i = 0; i < result.length; i += PROMISE_CHUNK_SIZE) {
                const chunk = result.slice(i, i + PROMISE_CHUNK_SIZE)
                const resolvedChunk = await Promise.all(chunk.map((fn) => fn()))
                finalResult.push(...resolvedChunk.flat())
              }
            } catch (e) {
              logger.error(
                `Error when querying resource data: ${JSON.stringify(e)}`,
              )
            }

            // Decrypt only if variant is selected
            if (select?.variant || select === undefined) {
              return Promise.all(
                finalResult.map(async (data) => {
                  data.variant = await _this.decryptData(data?.variant)
                  return data
                }),
              )
            }

            return finalResult
          },
        },
      },
    })
  }

  logQuery(q) {
    const { query, params } = q
    const parsedParams: any = JSON.parse(params)
    let parsedQuery = query

    for (let i = 0; i < parsedParams.length; i++) {
      const key = `$${i + 1}`

      const value =
        typeof parsedParams[i] === 'string'
          ? `'${parsedParams[i]}'`
          : parsedParams[i]

      parsedQuery = parsedQuery.replace(key, value)
    }

    process.stdout.write('--------------------------\n')
    process.stdout.write(parsedQuery)
    process.stdout.write('\n--------------------------\n')
  }

  connectMasterDB() {
    return this.prismaMasterDb
  }

  connectSlaveDB() {
    return this.prismaSlaveDb
  }

  async onModuleInit() {
    await this.$connect().catch((error: PrismaClientInitializationError) => {
      this.logger.error(
        `🆘 Prisma failed to connect master url: ${process.env.DATABASE_URL.replace(
          process.env.POSTGRES_PASSWORD,
          '*****',
        )} - Error code: ${error.errorCode} - Client version: ${
          error.clientVersion
        }`,
      )
      // ? Throw error to make sure below event listernners won't be registered
      throw error
    })
    this.logger.log(
      `🚀 Prisma connected master url: ${process.env.DATABASE_URL.replace(
        process.env.POSTGRES_PASSWORD,
        '*****',
      )}`,
    )

    await this.prismaMasterDb
      .$connect()
      .catch((error: PrismaClientInitializationError) => {
        this.logger.error(error)
        throw error
      })

    await this.prismaSlaveDb
      .$connect()
      .catch((error: PrismaClientInitializationError) => {
        this.logger.error(error)
        throw error
      })

    this.$on('info', (e) => {
      this.logger.log(e)
    })

    this.$on('warn', (e) => {
      this.logger.warn(e)
    })

    // // enable sql statement logs on local environment
    if (process.env.ENV_DEPLOY === ENV_DEPLOY.LOCAL) {
      this.$on('query', this.logQuery)
    }

    this.$on('error', (e) => {
      if (e instanceof PrismaClientRustPanicError) {
        this.logger.error(e.message, e.stack)
      } else if (
        e instanceof PrismaClientKnownRequestError ||
        e instanceof PrismaClientUnknownRequestError
      ) {
        // What to do? Just temporarily skip those non-system errors
      } else {
        this.logger.error(e)
      }
    })
  }

  async onModuleDestroy() {
    await this.$disconnect()
    await this.prismaMasterDb.$disconnect()
    await this.prismaSlaveDb.$disconnect()
    this.logger.log('🚧 Prisma disconnected!')
  }

  isVariantEncryptingModel(model: Prisma.ModelName): boolean {
    return VARIANT_ENCRYPTING_MODELS.has(model)
  }

  isVariantDecryptingModel(model: Prisma.ModelName): boolean {
    return VARIANT_DECRYPTING_MODELS.has(model)
  }

  async decryptData(data) {
    if (data?.cipher && data?.salt) {
      return await this.securityService.decryptData(data as CipherData)
    }

    return data
  }

  conditionalPrismaOperationMiddleware(): Prisma.Middleware {
    return async (
      params: Prisma.MiddlewareParams,
      next: (params: Prisma.MiddlewareParams) => Promise<any>,
    ): Promise<any> => {
      if (this.prismaSlaveDb && params.model) {
        if (minimatch(params.action, '+(find*|query*|aggregate)')) {
          const result = await this.prismaSlaveDb[params.model][params.action](
            params.args,
          )
          return result
        }
      }
      const result = await next(params)
      return result
    }
  }

  variantReadingMiddleware(): Prisma.Middleware {
    return async (
      params: Prisma.MiddlewareParams,
      next: (params: Prisma.MiddlewareParams) => Promise<any>,
    ): Promise<any> => {
      try {
        if (this.isVariantDecryptingModel(params.model)) {
          if (params.action === PRISMA_ACTION.FIND_MANY) {
            const result: any[] = await next(params)
            return Promise.all(
              result.map(async (data) => {
                data.variant = await this.decryptData(data?.variant)
                return data
              }),
            )
          }
          if (
            params.action === PRISMA_ACTION.FIND_FIRST ||
            params.action === PRISMA_ACTION.FIND_UNIQUE
          ) {
            const result: any = await next(params)
            if (result?.variant) {
              result.variant = await this.decryptData(result?.variant)
            }
            return result
          }
        }
      } catch (err) {
        this.logger.error(
          `Middleware variant Reading ${params?.action}: ${JSON.stringify(
            err,
          )}`,
        )
        if (params.args?.data) {
          params.args.data.message = 'Error while reading variant'
          params.args.data.status = IntegrationStatus.ERROR
        }
      }
      return next(params)
    }
  }

  variantSavingMiddleware(): Prisma.Middleware {
    return async (
      params: Prisma.MiddlewareParams,
      next: (params: Prisma.MiddlewareParams) => Promise<any>,
    ): Promise<any> => {
      try {
        let variant: any
        if (this.isVariantEncryptingModel(params.model)) {
          if (
            params.action === PRISMA_ACTION.CREATE_MANY ||
            params.action === PRISMA_ACTION.UPDATE_MANY
          ) {
            if (Array.isArray(params.args?.data)) {
              const arrData: any[] = params.args?.data
              if (arrData.length > 0) {
                params.args.data = await Promise.all(
                  arrData.map(async (item) => {
                    const variant = item?.variant
                    if (variant) {
                      item.variant = await this.securityService.encrypt(variant)
                    }
                    return item
                  }),
                )
              }
            } else {
              variant = params.args?.data?.variant
              if (variant) {
                params.args.data = await this.securityService.encrypt(variant)
              }
            }

            return await next(params)
          }

          if (
            params.action === PRISMA_ACTION.CREATE ||
            params.action === PRISMA_ACTION.UPDATE
          ) {
            variant = params.args?.data?.variant

            // Encrypt variant and save them to database
            if (variant) {
              params.args.data.variant = await this.securityService.encrypt(
                variant,
              )
            }
            const result = await next(params)
            variant = result.variant
            // Set variant back to original value
            result.variant = await this.decryptData(variant)
            return result
          }
        }
      } catch (err) {
        this.logger.error(`variant saving middleware ${params?.action}: ${err}`)
        if (params.args?.data) {
          params.args.data.variant = undefined
        }
      }
      return next(params)
    }
  }

  credentialsSavingMiddleware(): Prisma.Middleware {
    return async (
      params: Prisma.MiddlewareParams,
      next: (params: Prisma.MiddlewareParams) => Promise<Integration>,
    ): Promise<Integration> => {
      try {
        let credentials: any
        if (params.model === PRISMA_MODEL.INTEGRATION) {
          if (
            params.action === PRISMA_ACTION.CREATE ||
            params.action === PRISMA_ACTION.UPDATE
          ) {
            credentials = params.args?.data?.credentials
            // Encrypt credentials and save them to database
            if (credentials) {
              params.args.data.credentials = await this.securityService.encrypt(
                credentials,
              )
            }
          }
        }
      } catch (err) {
        this.logger.error(`${params?.action}: ${err}`)
        if (params.args?.data) {
          params.args.data.message = 'Error while saving credentials'
          params.args.data.status = IntegrationStatus.ERROR
          params.args.data.credentials = undefined
        }
      }
      return next(params)
    }
  }

  costDailySavingMiddleware(): Prisma.Middleware {
    return async (
      params: Prisma.MiddlewareParams,
      next: (params: Prisma.MiddlewareParams) => Promise<Integration>,
    ): Promise<Integration> => {
      try {
        let amountInUsd: any
        let currencyUnit: any
        let amount: any
        if (
          params.model === PRISMA_MODEL.COST_DAILY ||
          params.model === PRISMA_MODEL.COST_BILLING ||
          params.model === PRISMA_MODEL.CREDIT_DISCOUNT_BY_INTEGRATION
        ) {
          if (
            params.action === PRISMA_ACTION.CREATE ||
            params.action === PRISMA_ACTION.UPDATE
          ) {
            amountInUsd = params.args?.data?.amountInUsd
            currencyUnit = params.args?.data?.currencyUnit
            amount = params.args?.data?.amount
            // Transform currency
            if (amountInUsd && currencyUnit && amount) {
              params.args.data.amountInUsd =
                await this.currencyService.convertToUSD(amount, currencyUnit)
            }
          }
          if (
            params.action === PRISMA_ACTION.CREATE_MANY ||
            params.action === PRISMA_ACTION.UPDATE_MANY
          ) {
            if (Array.isArray(params.args?.data)) {
              const arrData: any[] = params.args?.data
              if (arrData.length > 0) {
                params.args.data = await Promise.all(
                  arrData.map(async (item) => {
                    const amountInUsd = item?.amountInUsd
                    const currencyUnit = item?.currencyUnit
                    const amount = item?.amount
                    if (amountInUsd && currencyUnit && amount) {
                      item.amountInUsd =
                        await this.currencyService.convertToUSD(
                          amount,
                          currencyUnit,
                        )
                    }
                    return item
                  }),
                )
              }
            } else {
              amountInUsd = params.args?.data?.amountInUsd
              currencyUnit = params.args?.data?.currencyUnit
              amount = params.args?.data?.amount
              // Transform currency
              if (amountInUsd && currencyUnit && amount) {
                params.args.data.amountInUsd =
                  await this.currencyService.convertToUSD(amount, currencyUnit)
              }
            }
          }
        }
      } catch (err) {
        this.logger.error(`${params?.action}: ${err}`)
        if (params.args?.data) {
          params.args.data.message = 'Error while saving cost daily'
          params.args.data.status = IntegrationStatus.ERROR
        }
      }
      return next(params)
    }
  }

  recommendationMiddleware(): Prisma.Middleware {
    return async (
      params: Prisma.MiddlewareParams,
      next: (params: Prisma.MiddlewareParams) => Promise<Integration>,
    ): Promise<Integration> => {
      try {
        let potentialSaving: any
        let currencyUnit: any
        if (params.model === PRISMA_MODEL.RECOMMENDATION) {
          if (
            params.action === PRISMA_ACTION.CREATE ||
            params.action === PRISMA_ACTION.UPDATE
          ) {
            potentialSaving = params.args?.data?.potentialSaving
            currencyUnit = params.args?.data?.currencyUnit
            // Transform currency
            if (potentialSaving && currencyUnit) {
              if (currencyUnit !== 'USD') {
                params.args.data.potentialSaving =
                  await this.currencyService.convertToUSD(
                    potentialSaving,
                    currencyUnit,
                  )
                params.args.data.currencyUnit = 'USD'
              }
            }
          }
          if (
            params.action === PRISMA_ACTION.CREATE_MANY ||
            params.action === PRISMA_ACTION.UPDATE_MANY
          ) {
            if (Array.isArray(params.args?.data)) {
              const arrData: any[] = params.args?.data
              if (arrData.length > 0) {
                params.args.data = await Promise.all(
                  arrData.map(async (item) => {
                    const potentialSaving = item?.potentialSaving
                    const currencyUnit = item?.currencyUnit
                    if (potentialSaving && currencyUnit) {
                      if (currencyUnit !== 'USD') {
                        item.potentialSaving =
                          await this.currencyService.convertToUSD(
                            potentialSaving,
                            currencyUnit,
                          )
                        item.currencyUnit = 'USD'
                      }
                    }
                    return item
                  }),
                )
              }
            } else {
              potentialSaving = params.args?.data?.potentialSaving
              currencyUnit = params.args?.data?.currencyUnit
              // Transform currency
              if (potentialSaving && currencyUnit) {
                if (currencyUnit !== 'USD') {
                  params.args.data.potentialSaving =
                    await this.currencyService.convertToUSD(
                      potentialSaving,
                      currencyUnit,
                    )
                  params.args.data.currencyUnit = 'USD'
                }
              }
            }
          }
        }
      } catch (err) {
        this.logger.error(`${params?.action}: ${err}`)
      }
      return next(params)
    }
  }

  // Currently not use
  credentialsReadingMiddleware(): Prisma.Middleware {
    return async (
      params: Prisma.MiddlewareParams,
      next: (params: Prisma.MiddlewareParams) => Promise<any>,
    ): Promise<any> => {
      try {
        if (params.model === PRISMA_MODEL.INTEGRATION) {
          if (params.action === PRISMA_ACTION.FIND_MANY) {
            const result: Integration[] = await next(params)
            return Promise.all(
              result.map(async (integration) => {
                integration.credentials = await this.decryptData(
                  integration?.credentials,
                )
                return integration
              }),
            )
          }
          if (
            params.action === PRISMA_ACTION.FIND_UNIQUE ||
            params.action === PRISMA_ACTION.FIND_FIRST
          ) {
            const result: Integration = await next(params)
            result.credentials = await this.decryptData(result?.credentials)
            return result
          }
        }
      } catch (err) {
        this.logger.error(`${params?.action}: ${err}`)
        if (params.args?.data) {
          params.args.data.message = 'Error while saving credentials'
          params.args.data.status = IntegrationStatus.ERROR
        }
      }
      return next(params)
    }
  }
}
