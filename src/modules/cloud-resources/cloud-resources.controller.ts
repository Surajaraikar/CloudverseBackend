import { Body, Controller, Post } from '@nestjs/common'
import { CloudResourcesService } from '@modules/cloud-resources/cloud-resources.service'

@Controller('assets')
export class CloudResourcesController {
  constructor(private readonly cloudResourcesService: CloudResourcesService) {}

  @Post('get-assets-by-ids')
  async getAssetsByIds(@Body() body: { ids: Array<number>; select?: any }) {
    const assets = await this.cloudResourcesService.getAssetsByIds(
      body.ids,
      body.select,
    )
    return {
      data: assets,
    }
  }
}
