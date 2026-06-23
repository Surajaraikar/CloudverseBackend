import { Global, Module } from '@nestjs/common'
import { PrismaService } from './prisma.service'
import { SecurityModule } from '../security/security.module'
import { K8sPrismaService } from '@modules/prisma/k8s.prisma.service'
import { CurrencyModule } from '../currency/currency.module'
import { ConfigService } from '@nestjs/config'

@Global()
@Module({
  imports: [SecurityModule, CurrencyModule],
  providers: [PrismaService, K8sPrismaService, ConfigService],
  exports: [PrismaService, K8sPrismaService],
})
export class PrismaModule {}
