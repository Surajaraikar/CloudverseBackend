import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common'
import { Prisma, PrismaClient } from '../../../prisma/generated/k8s-client'
import {
  PrismaClientInitializationError,
  PrismaClientKnownRequestError,
  PrismaClientRustPanicError,
  PrismaClientUnknownRequestError,
} from '../../../prisma/generated/k8s-client/runtime/library'

import { LogLevel, PRISMA_CLIENT_OPTIONS } from '../../prisma.config'

@Injectable()
export class K8sPrismaService
  extends PrismaClient<Prisma.PrismaClientOptions, LogLevel>
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(K8sPrismaService.name)

  constructor() {
    super({ ...PRISMA_CLIENT_OPTIONS })
  }

  async onModuleInit() {
    await this.$connect().catch((error: PrismaClientInitializationError) => {
      this.logger.error(
        `🆘 K8s Prisma failed to connect: k8s_external_endpoint - Error code: ${error.errorCode} - Client version: ${error.clientVersion}`,
      )
      // ? Throw error to make sure below event listener won't be registered
      throw error
    })
    this.logger.log('🚀 K8s Prisma connected url: k8s_external_endpoint')

    this.$on('query', (e) => {
      // console.log('>>> query', e)
    })

    this.$on('info', (e) => {
      this.logger.log(e)
    })

    this.$on('warn', (e) => {
      this.logger.warn(e)
    })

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
    this.logger.log('🚧 K8s Prisma disconnected!')
  }
}
