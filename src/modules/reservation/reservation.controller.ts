import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common'
import { ReservationService } from './reservation.service'
import { ExternalAuthGuard } from '@common/guards/external-auth.guard'
import { DiscoveryRIByIntegrationIdDto } from './dto/discovery.dto'

@Controller('reservation')
export class ReservationController {
  constructor(private readonly reservationService: ReservationService) {}

  @UseGuards(ExternalAuthGuard)
  @Post('discovery')
  @HttpCode(HttpStatus.OK)
  async discoveryRIByIntegrationId(
    @Body() body: DiscoveryRIByIntegrationIdDto,
  ) {
    const { orgId, startDate, endDate, integrationIds } = body
    await this.reservationService.discoveryRIByIntegrationId(
      orgId,
      integrationIds,
    )
    await this.reservationService.discoveryRIUtilization(
      orgId,
      startDate,
      endDate,
    )
    await this.reservationService.discoveryRICoverage(orgId, startDate, endDate)
    return 'success'
  }
}
