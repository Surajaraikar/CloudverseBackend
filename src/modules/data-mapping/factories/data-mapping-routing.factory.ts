import { Injectable, Logger } from '@nestjs/common'
import { DataMappingEnum } from '../../../common/enums/data-mapping.enum'
import { DataMappingInterface } from '../../../common/interfaces/data-mapping.interface'
import { TaggingService } from '../tagging/tagging.service'

@Injectable()
export class DataMappingRouting {
  constructor(private taggingService: TaggingService) {}

  private logger = new Logger(DataMappingRouting.name)

  getCloudService(name: string): DataMappingInterface {
    this.logger.log(`ResourceType: ${name}`)
    switch (name) {
      case DataMappingEnum.TAGGING:
        return this.taggingService
      default:
        this.logger.error(`Service ${name} not found!`)
        return null
    }
  }
}
