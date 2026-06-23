import { IsIn, IsNotEmpty, IsString } from 'class-validator'
import { AwsRegions } from '../../../../../../common/constants/region.constant'

export class FindOneAwsCeInstanceDto {
  @IsNotEmpty()
  @IsString()
  @IsIn(AwsRegions)
  region: string

  @IsNotEmpty()
  @IsString()
  instanceId: string

  constructor(region: string, instanceId: string) {
    this.region = region
    this.instanceId = instanceId
  }

  toAwsParams() {
    return {
      InstanceIds: [this.instanceId],
    }
  }
}
