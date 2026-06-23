import { AwsRegionsEnum } from '../enums/aws-regions.enum'

export interface TaggingDataInterface {
  region?: AwsRegionsEnum | string
  cloudId: string
  zone?: string
  labels?: any
  labelFingerprint?: string
  tags?: any
  resourceArn?: string
}
