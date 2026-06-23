import { Module } from '@nestjs/common'
import { AhbService } from './ahb.service'
import { AhbAzureService } from './azure/ahb-azure.service'
import { PrismaModule } from '../../prisma/prisma.module'
@Module({
  imports: [PrismaModule],
  providers: [AhbService, AhbAzureService],
  exports: [AhbService],
})
export class AhbModule {} 