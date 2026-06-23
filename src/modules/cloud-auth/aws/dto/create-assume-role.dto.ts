import { AssumeRoleCommandInput } from '@aws-sdk/client-sts'
import {
  IsAlphanumeric,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator'

export class CreateAssumeRoleDto {
  @IsString()
  @IsNotEmpty()
  roleArn: string

  @IsString()
  @IsNotEmpty()
  @IsAlphanumeric()
  roleSessionName: string

  @IsString()
  @IsOptional()
  externalId?: string

  constructor(roleArn: string, roleSessionName: string, externalId?: string) {
    this.roleArn = roleArn
    this.roleSessionName = roleSessionName
    this.externalId = externalId
  }

  toAwsParams(): AssumeRoleCommandInput {
    return {
      RoleArn: this.roleArn,
      ExternalId: this.externalId || undefined,
      RoleSessionName: this.roleSessionName,
    }
  }
}
