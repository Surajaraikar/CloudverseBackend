import { Module } from '@nestjs/common'
import { ReservationService } from './reservation.service'
import { PrismaModule } from '@modules/prisma/prisma.module'
import { ReservationResolver } from './reservation.resolver'
import { SecurityModule } from '@modules/security/security.module'
import { ReservationController } from './reservation.controller'

@Module({
  imports: [PrismaModule, SecurityModule],
  providers: [ReservationService, ReservationResolver],
  exports: [ReservationService],
  controllers: [ReservationController],
})
export class ReservationModule {}
