import {
  IsArray,
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator'
import {
  CloudInit,
  UrlInfluxDB,
} from '../../../../../../common/constants/cloudinit.constant'

export class CreateDoCeInstanceDto {
  @IsNotEmpty()
  @IsString()
  name: string

  @IsNotEmpty()
  @IsString()
  region: string

  @IsNotEmpty()
  @IsString()
  size: string

  @IsNotEmpty()
  @IsString()
  image: string

  @IsOptional()
  @IsNotEmpty()
  @IsString()
  sshKey?: string[]

  @IsOptional()
  @IsBoolean()
  isBackup?: boolean

  @IsOptional()
  @IsBoolean()
  isIpv6?: boolean

  @IsOptional()
  @IsString()
  userData?: string

  @IsOptional()
  @IsString()
  privateNetworking?: string

  @IsOptional()
  @IsString()
  volume?: string

  @IsOptional()
  @IsArray()
  tags?: string[]

  @IsOptional()
  @IsString()
  orgName?: string

  @IsOptional()
  @IsString()
  email?: string

  constructor(
    name: string,
    region: string,
    size: string,
    image: string,
    sshKey?: string[],
    isBackup?: boolean,
    isIpv6?: boolean,
    userData?: string,
    privateNetworking?: string,
    volume?: string,
    tags?: string[],
  ) {
    this.name = name
    this.region = region
    this.size = size
    this.image = image
    this.sshKey = sshKey || []
    this.isBackup = isBackup || false
    this.isIpv6 = isIpv6 || false
    this.userData = userData || null
    this.privateNetworking = privateNetworking || null
    this.volume = volume || null
    this.tags = tags || []
  }

  toDoParams() {
    let cloudinit = CloudInit.replace('##URL_INFLUXDB##', UrlInfluxDB)
    cloudinit = cloudinit.replace('##ORG##', this.orgName)
    cloudinit = cloudinit.replace('##HOST_NAME##', this.name)
    cloudinit = cloudinit.replace('##EMAIL##', this.email)
    cloudinit = cloudinit.replace('##INFLUX_DB##', this.orgName)
    const userData = Buffer.from(cloudinit).toString('base64')

    return {
      name: this.name,
      region: this.region,
      size: this.size,
      ssh_key: this.sshKey,
      backups: this.isBackup,
      ipv6: this.isIpv6,
      user_data: userData,
      private_networking: this.privateNetworking,
      volumes: this.volume,
      tags: this.tags,
    }
  }
}
