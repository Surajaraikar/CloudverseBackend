import { Test, TestingModule } from '@nestjs/testing'
import { SecurityService } from '@modules/security/security.service'
import { CurrencyService } from '@modules/currency/currency.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { PrismaModule } from '@modules/prisma/prisma.module'
import { ReservationService } from './reservation.service'
import { ReservationModule } from './reservation.module'

describe('Reservation service', () => {
  let reservationService: ReservationService

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      imports: [RedisCacheModule, PrismaModule, ReservationModule],
      providers: [SecurityService, CurrencyService],
    }).compile()

    reservationService = moduleRef.get<ReservationService>(ReservationService)
  })

  describe('Reservation service', () => {
    it('Reservation service', async () => {
      expect(true).toBe(true)
    })
  })
})
