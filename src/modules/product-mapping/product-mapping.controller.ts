import {
  Body,
  Controller,
  Delete,
  Get,
  Logger,
  Param,
  Post,
  Put,
  Query,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { ProductMappingNoOfAssetsInterface } from '@common/interfaces/product-mark-shared-resource.interface'
import {
  CreateOrUpdateManyProductMappingInput,
  SyncHistoricalCostProductDto,
} from './dto/create-or-update-many-product-mapping.input'
import { QueryNoOfAssetDto } from './dto/query-no-of-asset-product.dto'
import { TopFiveProductByAssetDto } from './dto/top-five-product-by-asset.dto'
import { ProductMappingService } from './product-mapping.service'
import { ExternalAuthGuard } from '@common/guards/external-auth.guard'

@Controller('product-mapping')
export class ProductMappingController {
  constructor(private readonly productMappingService: ProductMappingService) {}

  private logger = new Logger(ProductMappingService.name)

  // Server to server
  @Post('createMany')
  async createMany(
    @Body() dto: CreateOrUpdateManyProductMappingInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<{
    success: boolean
  }> {
    return this.productMappingService.createProductMappings(user.orgId, dto)
  }

  @UseGuards(ExternalAuthGuard)
  @Post('auto-sync-cost-product')
  syncCostProduct(@Body() dto: SyncHistoricalCostProductDto) {
    const { orgId, productId } = dto
    return this.productMappingService.syncCostProduct(orgId, productId)
  }

  // Server to server
  @Put('updateMany')
  async update(
    @Body() dto: CreateOrUpdateManyProductMappingInput,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.productMappingService.updateProductMappingData(user.orgId, dto)
  }

  // Server to server
  @Delete(':productId')
  async delete(
    @Param('productId', ParseIntPipe) productId: number,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.productMappingService.deleteAll(user.orgId, productId)
  }

  // Server to server
  @Get('getTotalAndCountByAssetState')
  async getTotalAndCountByAssetState(
    @Query() dto: TopFiveProductByAssetDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    const productIds = dto?.productIds || []
    this.logger.log(
      `getTotalAndCountByAssetState query productIds: ${productIds}`,
    )
    return this.productMappingService.getTotalAndCountByAssetState(
      user.orgId,
      productIds.map((id) => parseInt(id as any)),
    )
  }

  // Server to server
  @Get('getNoOfAssets')
  async getNoOfAssets(
    @Query() dto: QueryNoOfAssetDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    const productIds = dto?.productIds || []
    this.logger.log(`getNoOfAssets query productIds: ${productIds}`)
    return this.productMappingService.getNoOfAssets(
      user,
      productIds.map((id) => parseInt(id as any)),
      dto.perspectiveType,
    )
  }
}
