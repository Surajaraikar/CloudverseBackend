import { Tag } from '@aws-sdk/client-ec2'
import { Type } from 'class-transformer'
import {
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
  ValidateNested,
} from 'class-validator'
import { AwsResourceTypesEnum } from '../../../../../../common/enums/aws-resource-types.enum'
import { TagDto } from './tag.dto'
import { AwsTagInterface } from '../../../../../../common/interfaces/aws-tag.interface'
import {
  CloudInit,
  UrlInfluxDB,
} from '../../../../../../common/constants/cloudinit.constant'
import { AwsRegionsEnum } from '../../../../../../common/enums/aws-regions.enum'
export class CreateAwsCeInstanceDto {
  @IsNotEmpty()
  @IsEnum(AwsRegionsEnum)
  region: string

  @IsNotEmpty()
  @IsString()
  name: string

  @IsNotEmpty()
  @IsString()
  imageId: string

  @IsNotEmpty()
  @IsString()
  instanceType: string

  @IsNotEmpty()
  @IsString()
  keyName: string

  @IsNotEmpty()
  @IsString()
  subnetId: string

  @IsNotEmpty()
  @IsArray()
  securityGroupIds: string[]

  @IsNotEmpty()
  @Type(() => Number)
  @IsInt()
  rootVolumeSize: number

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(3)
  count?: number

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TagDto)
  tags?: AwsTagInterface[]

  @IsOptional()
  @IsString()
  volumeType?: string

  @IsOptional()
  @IsString()
  orgName?: string

  @IsOptional()
  @IsString()
  email?: string

  constructor(
    region: string,
    name: string,
    imageId: string,
    instanceType: string,
    keyName: string,
    subnetId: string,
    securityGroupIds: string[],
    rootVolumeSize: number,
    count?: number,
    tags?: AwsTagInterface[],
    volumeType?: string,
  ) {
    this.region = region
    this.name = name
    this.imageId = imageId
    this.instanceType = instanceType
    this.keyName = keyName
    this.subnetId = subnetId
    this.securityGroupIds = securityGroupIds
    this.rootVolumeSize = rootVolumeSize
    this.count = count
    this.tags = tags
    this.volumeType = volumeType
  }

  toAwsParams() {
    const tagInstanceName = [{ key: 'Name', value: this.name }]
    const tags = this.tags
      ? [...this.tags, ...tagInstanceName]
      : tagInstanceName

    let cloudinit = CloudInit.replace('##URL_INFLUXDB##', UrlInfluxDB)
    cloudinit = cloudinit.replace('##ORG##', this.orgName)
    cloudinit = cloudinit.replace('##HOST_NAME##', this.name)
    cloudinit = cloudinit.replace('##EMAIL##', this.email)
    cloudinit = cloudinit.replace('##INFLUX_DB##', this.orgName)
    const userData = Buffer.from(cloudinit).toString('base64')

    return {
      AdditionalInfo: this.name,
      ImageId: this.imageId, // AMI_ID
      InstanceType: this.instanceType,
      KeyName: this.keyName, // KEY_PAIR_NAME
      SubnetId: this.subnetId,
      SecurityGroupIds: this.securityGroupIds,
      BlockDeviceMappings: [
        {
          DeviceName: '/dev/sda1', // for example, /dev/sdh or xvdh
          Ebs: {
            DeleteOnTermination: true,
            VolumeSize: this.rootVolumeSize,
            VolumeType: this.volumeType || 'gp2',
          },
        },
      ],
      MinCount: this.count,
      MaxCount: this.count,
      TagSpecifications: [
        {
          ResourceType: AwsResourceTypesEnum.INSTANCE,
          Tags: this.tagsTransform(tags),
        },
      ],
      UserData: userData,
    }
  }

  private tagsTransform(tags: AwsTagInterface[]): Tag[] {
    return tags.map((tag) => ({
      Key: tag.key,
      Value: tag.value,
    }))
  }
}
