import { Controller, Post } from '@nestjs/common'
import { SubOrganizationService } from './sub-organization.service'

@Controller('sub-organization')
export class SubOrganizationController {
  constructor(
    private readonly subOrganizationService: SubOrganizationService,
  ) {}

  @Post('sync')
  async sync(): Promise<void> {
    await this.subOrganizationService.sync()
  }
}
