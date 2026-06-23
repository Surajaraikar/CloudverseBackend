import { Type } from 'class-transformer'
import { IsArray, IsOptional, IsString, ValidateNested } from 'class-validator'

export class GetReservedInstancesDto {
  @IsOptional()
  @IsString()
  offeringClass?: string

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => String)
  reservedInstancesIds?: string[]

  @IsOptional()
  @IsString()
  offeringType?: string

  constructor(
    offeringClass?: string,
    reservedInstancesIds?: string[],
    offeringType?: string,
  ) {
    this.offeringClass = offeringClass
    this.reservedInstancesIds = reservedInstancesIds
    this.offeringType = offeringType
  }

  toAwsParams() {
    return {
      OfferingClass: this.offeringClass,
      ReservedInstancesIds: this.reservedInstancesIds,
      OfferingType: this.offeringType,
    }
  }
}
