import { IsIn, IsNotEmpty, IsString } from 'class-validator'
import { AwsRegions } from '../../../../../../common/constants/region.constant'

export class DeleteAwsCeInstanceDto {
  @IsNotEmpty()
  @IsString()
  @IsIn(AwsRegions)
  region: string

  @IsNotEmpty()
  @IsString({ each: true })
  instanceIds: string[]

  constructor(region: string, instanceIds: string[]) {
    this.region = region
    this.instanceIds = instanceIds
  }

  toAwsParams() {
    return {
      InstanceIds: this.instanceIds,
    }
  }
}
