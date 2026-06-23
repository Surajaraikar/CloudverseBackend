import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Logger,
  Post,
  UseGuards,
} from '@nestjs/common'
import { AwsServicesReportService } from './aws-services-report.service'
import { ExternalAuthGuard } from '@common/guards/external-auth.guard'
import { GetEc2InstancesDto } from './dto/get-ec2-instances.dto'
import { GetBackupDto } from './dto/get-backup.dto'

@Controller('aws-services-report')
export class AwsServicesReportController {
  constructor(
    private readonly awsServicesReportService: AwsServicesReportService,
  ) {}
  private logger = new Logger(AwsServicesReportController.name)

  @UseGuards(ExternalAuthGuard)
  @Post('sync-ec2')
  @HttpCode(HttpStatus.OK)
  async syncAwsCostServices(@Body() body: GetEc2InstancesDto) {
    const { orgId } = body
    try {
      return await this.awsServicesReportService.getEC2Instances(orgId)
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync AWS Cost Service at Daily Granularity: ${error.message} stack: ${error.stack}`,
      )
      return { message: '❌ Something went wrong', error }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-security-group')
  @HttpCode(HttpStatus.OK)
  async syncSecurityGroup(@Body() body: GetEc2InstancesDto) {
    const { orgId } = body
    try {
      return await this.awsServicesReportService.getSecurityGroups(orgId)
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync AWS Cost Service at Daily Granularity: ${error.message} stack: ${error.stack}`,
      )
      return { message: '❌ Something went wrong', error }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-rds')
  @HttpCode(HttpStatus.OK)
  async syncRds(@Body() body: GetEc2InstancesDto) {
    const { orgId } = body
    try {
      return await this.awsServicesReportService.getRds(orgId)
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync AWS Cost Service at Daily Granularity: ${error.message} stack: ${error.stack}`,
      )
      return { message: '❌ Something went wrong', error }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-elastic-ip')
  @HttpCode(HttpStatus.OK)
  async syncElasticIP(@Body() body: GetEc2InstancesDto) {
    const { orgId } = body
    try {
      return await this.awsServicesReportService.getElasticIP(orgId)
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync AWS Cost Service at Daily Granularity: ${error.message} stack: ${error.stack}`,
      )
      return { message: '❌ Something went wrong', error }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-s3')
  @HttpCode(HttpStatus.OK)
  async syncS3(@Body() body: GetEc2InstancesDto) {
    const { orgId } = body
    try {
      return await this.awsServicesReportService.getS3Instances(orgId)
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync AWS S3: ${error.message} stack: ${error.stack}`,
      )
      return { message: '❌ Something went wrong', error }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-route-53')
  @HttpCode(HttpStatus.OK)
  async syncRoute53(@Body() body: GetEc2InstancesDto) {
    const { orgId } = body
    try {
      return await this.awsServicesReportService.getRoute53Reports(orgId)
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync AWS Route 53: ${error.message} stack: ${error.stack}`,
      )
      return { message: '❌ Something went wrong', error }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-VPCs')
  @HttpCode(HttpStatus.OK)
  async syncVPCs(@Body() body: GetEc2InstancesDto) {
    const { orgId } = body
    try {
      return await this.awsServicesReportService.getVPCReports(orgId)
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync AWS VPCs: ${error.message} stack: ${error.stack}`,
      )
      return { message: '❌ Something went wrong', error }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-subnets')
  @HttpCode(HttpStatus.OK)
  async syncSubnets(@Body() body: GetEc2InstancesDto) {
    const { orgId } = body
    try {
      return await this.awsServicesReportService.getSubnetReports(orgId)
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync AWS Subnets: ${error.message} stack: ${error.stack}`,
      )
      return { message: '❌ Something went wrong', error }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-backup')
  @HttpCode(HttpStatus.OK)
  async syncBackups(@Body() body: GetBackupDto) {
    const { orgId, period, isGet30Days } = body
    try {
      return await this.awsServicesReportService.getBackupReports(
        orgId,
        period,
        isGet30Days,
      )
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync AWS Backup: ${error.message} stack: ${error.stack}`,
      )
      return { message: '❌ Something went wrong', error }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-load-balancer')
  @HttpCode(HttpStatus.OK)
  async syncLoadBalancer(@Body() body: GetEc2InstancesDto) {
    const { orgId } = body
    try {
      return await this.awsServicesReportService.getLoadBalancerReports(orgId)
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync AWS Load Balancer: ${error.message} stack: ${error.stack}`,
      )
      return { message: '❌ Something went wrong', error }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-volume')
  @HttpCode(HttpStatus.OK)
  async syncVolume(@Body() body: GetEc2InstancesDto) {
    const { orgId } = body
    try {
      return await this.awsServicesReportService.getVolumeReports(orgId)
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync AWS Volume: ${error.message} stack: ${error.stack}`,
      )
      return { message: '❌ Something went wrong', error }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-event-bridge-rule')
  @HttpCode(HttpStatus.OK)
  async syncEventBridgeRule(@Body() body: GetEc2InstancesDto) {
    const { orgId } = body
    try {
      return await this.awsServicesReportService.getEventBridgeRulesReports(
        orgId,
      )
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync AWS Event Bridge: ${error.message} stack: ${error.stack}`,
      )
      return { message: '❌ Something went wrong', error }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-kms')
  @HttpCode(HttpStatus.OK)
  async syncKms(@Body() body: GetEc2InstancesDto) {
    const { orgId } = body
    try {
      return await this.awsServicesReportService.getKMSReports(orgId)
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync AWS KMS: ${error.message} stack: ${error.stack}`,
      )
      return { message: '❌ Something went wrong', error }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-api-gateway')
  @HttpCode(HttpStatus.OK)
  async syncApiGateway(@Body() body: GetEc2InstancesDto) {
    const { orgId } = body
    try {
      await this.awsServicesReportService.getRestApiGateWayReports(orgId)
      await this.awsServicesReportService.getHttpWebhookApiReports(orgId)
      return 'Done'
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync AWS Api Gateway: ${error.message} stack: ${error.stack}`,
      )
      return { message: '❌ Something went wrong', error }
    }
  }

  @Post('sync-secret-manager')
  @HttpCode(HttpStatus.OK)
  async syncSecretManager(@Body() body: GetEc2InstancesDto) {
    const { orgId } = body
    try {
      return await this.awsServicesReportService.getSecretManagerReports(orgId)
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync AWS SecretManager: ${error.message} stack: ${error.stack}`,
      )
      return { message: '❌ Something went wrong', error }
    }
  }

  @Post('sync-lambda')
  @HttpCode(HttpStatus.OK)
  async syncLambda(@Body() body: GetEc2InstancesDto) {
    const { orgId } = body
    try {
      return await this.awsServicesReportService.getLambdaReports(orgId)
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync AWS Lambda: ${error.message} stack: ${error.stack}`,
      )
      return { message: '❌ Something went wrong', error }
    }
  }
}
