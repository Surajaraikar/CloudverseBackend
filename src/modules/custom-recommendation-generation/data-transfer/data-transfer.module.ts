import { Module } from '@nestjs/common'
import { DataTransferService } from './data-transfer.service'
import { PrismaModule } from '../../prisma/prisma.module'
@Module({
  imports: [PrismaModule],
  providers: [DataTransferService],
  exports: [DataTransferService],
})
export class DataTransferModule{}
