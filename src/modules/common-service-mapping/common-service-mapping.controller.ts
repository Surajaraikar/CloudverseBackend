import {
  Logger,
  Controller,
  Post,
  Get,
  Query,
  Body,
  Delete,
  Param,
  ParseIntPipe,
  Put,
  UseGuards,
} from '@nestjs/common'

import { CommonServiceMappingCreateManyDto } from '@modules/common-service-mapping/dto/common-service-mapping-create-many-dto'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { CommonServiceMappingService } from './common-service-mapping.service'
import { ExternalAuthGuard } from '@common/guards/external-auth.guard'

@Controller('common-service-mapping')
export class CommonServiceMappingController {
  private logger = new Logger(CommonServiceMappingService.name)
  constructor(
    private readonly commonserviceMappingService: CommonServiceMappingService,
  ) {}

  // Server to server
  @Post('createMany')
  async createMany(
    @Body() dto: CommonServiceMappingCreateManyDto,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<{ count: number }> {
    return this.commonserviceMappingService.createMany(user.orgId, dto)
  }

  // Server to server
  @UseGuards(ExternalAuthGuard)
  @Post('create-many-aws-unallocated')
  async createManyAwsUnallocated(
    @Body() dto: CommonServiceMappingCreateManyDto,
  ): Promise<{ count: number }> {
    return this.commonserviceMappingService.createMany(dto.orgId, dto)
  }

  // Server to server
  @Put('updateMany')
  async update(
    @Body() dto: CommonServiceMappingCreateManyDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.commonserviceMappingService.updateMany(user.orgId, dto)
  }

  // Server to server
  @Get('getNoOfAssets')
  async getNoOfAssets(
    @Query() dto: { commonServiceIds: string[] },
    @CurrentUser() user: CurrentUserInterface,
  ) {
    const commonServiceIds = dto?.commonServiceIds || []
    this.logger.log(`getNoOfAssets query commonServiceIds: ${commonServiceIds}`)

    return this.commonserviceMappingService.getNoOfAssets(
      user,
      commonServiceIds.map((id) => parseInt(id as any)),
    )
  }

  // Server to server
  @Delete(':commonServiceId')
  async delete(
    @Param('commonServiceId', ParseIntPipe) commonServiceId: number,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.commonserviceMappingService.deleteAll(
      user.orgId,
      commonServiceId,
    )
  }
}
