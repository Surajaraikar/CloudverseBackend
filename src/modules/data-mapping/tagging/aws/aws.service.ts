import {
  CostAllocationTagStatus,
  CostExplorerClient,
  UpdateCostAllocationTagsStatusCommand,
  UpdateCostAllocationTagsStatusCommandOutput,
} from '@aws-sdk/client-cost-explorer'
import { DynamoDBClient, TagResourceCommand } from '@aws-sdk/client-dynamodb'
import {
  CreateTagsCommand,
  CreateTagsCommandOutput,
  EC2Client,
} from '@aws-sdk/client-ec2'
import _EFSClient from '@aws-sdk/client-efs'
import {
  EKSClient,
  TagResourceCommand as EKSTagResourceCommand,
} from '@aws-sdk/client-eks'
import { TagResourceCommandInput } from '@aws-sdk/client-eks/dist-types/commands/TagResourceCommand'
import {
  ElasticBeanstalkClient,
  UpdateTagsForResourceCommand,
} from '@aws-sdk/client-elastic-beanstalk'
import {
  AddTagsCommand,
  ElasticLoadBalancingV2Client,
} from '@aws-sdk/client-elastic-load-balancing-v2'

import {
  AddTagsToResourceCommand as ElastiCacheAddTagsToResourceCommand,
  ElastiCacheClient,
} from '@aws-sdk/client-elasticache'
import { AddTagsToVaultCommand, GlacierClient } from '@aws-sdk/client-glacier'
import {
  MediaConnectClient,
  TagResourceCommand as MediaConnectTagResourceCommand,
} from '@aws-sdk/client-mediaconnect'
import {
  MediaPackageClient,
  TagResourceCommand as MediapackageTagResourceCommand,
} from '@aws-sdk/client-mediapackage'
import {
  MediaPackageVodClient,
  TagResourceCommand as MediapackageVodTagResourceCommand,
} from '@aws-sdk/client-mediapackage-vod'
import {
  MediaStoreClient,
  TagResourceCommand as MediaStoreTagResourceCommand,
} from '@aws-sdk/client-mediastore'
import {
  MediaTailorClient,
  TagResourceCommand as MediaTailorTagResourceCommand,
} from '@aws-sdk/client-mediatailor'
import {
  CreateTagsCommand as MediaLiveCreateTagsCommand,
  MediaLiveClient,
} from '@aws-sdk/client-medialive'
import {
  CloudFrontClient,
  TagResourceCommand as CloudFrontCreateTagsCommand,
} from '@aws-sdk/client-cloudfront'
import {
  CreateTagsCommand as MqCreateTagsCommand,
  MqClient,
} from '@aws-sdk/client-mq'
import { AddTagsToResourceCommand, RDSClient } from '@aws-sdk/client-rds'
import {
  ChangeTagsForResourceCommand,
  Route53Client,
} from '@aws-sdk/client-route-53'
import {
  Route53ResolverClient,
  TagResourceCommand as Route53ResolverTagResourceCommand,
} from '@aws-sdk/client-route53resolver'
import {
  KMSClient,
  Tag as KMSTag,
  TagResourceCommand as KMSTagResourceCommand,
} from '@aws-sdk/client-kms'
import {
  PutBucketTaggingCommand,
  GetBucketLocationCommand,
  GetBucketTaggingCommand,
  S3Client,
} from '@aws-sdk/client-s3'
import {
  ECSClient,
  TagResourceCommand as ECSTagResourceCommand,
} from '@aws-sdk/client-ecs'
import { AwsRegions } from '@common/constants/region.constant'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'
import { CloudverseTagKeyEnum } from '@common/enums/cloudverse-tag-key.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { AwsCredentialsInterface } from '@common/interfaces/aws-credentials.interface'
import { TaggingDataInterface } from '@common/interfaces/tagging-data.interface'
import { TaggingOutputInterface } from '@common/interfaces/tagging-output.interface'
import { CipherData } from '@common/types/cipher-credentials'
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { Integration } from '@prisma/client'
import { SecurityService } from '../../../security/security.service'
import { CreateTagDto } from './dto/create-tag.dto'
import { AWSTagKeyTagValueDto, TagDto, TagLowerCaseDto } from './dto/tag.dto'
import { UpdateAllocationTagsStatusDto } from './dto/update-allocation-tags-status.dto'
import {
  APIGatewayClient,
  TagResourceCommand as ApiGatewayTagResourceCommand,
} from '@aws-sdk/client-api-gateway'
import {
  SNSClient,
  TagResourceCommand as SNSTagResourceCommand,
} from '@aws-sdk/client-sns'
import {
  AddTagsToResourceCommand as DocDBAddTagsToResourceCommand,
  DocDBClient,
} from '@aws-sdk/client-docdb'
import {
  SecretsManagerClient,
  TagResourceCommand as SerectManagerTagResourceCommand,
} from '@aws-sdk/client-secrets-manager'
import _ from 'lodash'
import {
  SQSClient,
  TagQueueCommand as SQSTagQueueCommand,
} from '@aws-sdk/client-sqs'
import {
  LambdaClient,
  TagResourceCommand as LambdaTagResourceCommand,
} from '@aws-sdk/client-lambda'
import {
  ResourceGroupsTaggingAPI,
  TagResourcesCommand,
} from '@aws-sdk/client-resource-groups-tagging-api'
import {
  CloudWatchEventsClient,
  TagResourceCommand as CloudWatchEventsTagResourceCommand,
} from '@aws-sdk/client-cloudwatch-events'
import {
  CloudTrailClient,
  AddTagsCommand as CloudTrailTagResourceCommand,
} from '@aws-sdk/client-cloudtrail'
import {
  TextractClient,
  TagResourceCommand as TextractTagResourceCommand,
} from '@aws-sdk/client-textract'

import {
  DrsClient,
  TagResourceCommand as DRSTagResourceCommand,
} from '@aws-sdk/client-drs' // ES Modules import
import {
  OrganizationsClient,
  TagResourceCommand as OrginazationTagResourceCommand,
} from '@aws-sdk/client-organizations'
import {
  OpenSearchServerlessClient,
  TagResourceCommand as OpenSearchServerlessTagResourceCommand,
} from '@aws-sdk/client-opensearchserverless'
import {
  RedshiftClient,
  CreateTagsCommand as RedshiftTagResourceCommand,
} from '@aws-sdk/client-redshift'
import isEmpty from 'lodash/isEmpty'

@Injectable()
export class AwsTaggingService {
  private logger = new Logger(AwsTaggingService.name)

  constructor(private readonly securityService: SecurityService) {}

  private convertTagArrayToObject(tags: TagDto[]) {
    let tagObject = {}
    tags.forEach((item) => {
      tagObject = {
        ...tagObject,
        [item.Key]: item.Value,
      }
    })
    return tagObject
  }

  private convertTagKeyTagValue(tags: TagDto[]): AWSTagKeyTagValueDto[] {
    const tagKeyValue: AWSTagKeyTagValueDto[] = []
    tags.forEach((item) => {
      const keyValue: AWSTagKeyTagValueDto = {
        TagKey: item.Key,
        TagValue: item.Value,
      }
      tagKeyValue.push(keyValue)
    })
    return tagKeyValue
  }

  private convertTagLowerCase(tags: TagDto[]): TagLowerCaseDto[] {
    const tagKeyValue: TagLowerCaseDto[] = []
    tags.forEach((item) => {
      const keyValue: TagLowerCaseDto = {
        key: item.Key,
        value: item.Value,
      }
      tagKeyValue.push(keyValue)
    })
    return tagKeyValue
  }

  private convertKeyValue(tags: TagDto[]): Record<string, string> | undefined {
    const tagKeyValue = {}
    tags.forEach((item) => {
      tagKeyValue[item.Key] = item.Value
    })
    if (!_.isEmpty(tagKeyValue)) {
      return tagKeyValue
    }
    return undefined
  }

  async createTagsWithSingleResource(
    integration: Integration,
    taggingData: TaggingDataInterface[],
    resourceType?: ResourceTypeEnum,
  ): Promise<TaggingOutputInterface[]> {
    const { credentials, provider, cloudIdentity } = integration
    const allTags = []
    for (const resource of taggingData) {
      const { region, cloudId, resourceArn } = resource
      const tags = [{ Key: CloudverseTagKeyEnum[provider], Value: cloudId }]
      const dto = new CreateTagDto(region as AwsRegionsEnum, [cloudId], tags, [
        resourceArn,
      ])
      try {
        const response = await this.createTagsWithMultiClient(
          credentials as CipherData,
          dto,
          resourceType,
          cloudIdentity,
        )

        // Make sure the data is created successfully, then we send the tag for saving to the DB
        if (!isEmpty(response)) {
          allTags.push(tags[0])
        }

        this.logger.log({
          response,
          resourceType,
          dto: dto.toAwsParams(),
        })
      } catch (e) {
        this.logger.error(e)
      }
    }
    return allTags
  }

  async createTagsWithMultipleResources(
    integration: Integration,
    taggingData: TaggingDataInterface[],
    tags: TagDto[],
  ): Promise<number> {
    const { credentials } = integration
    let count = 0
    for (const region of AwsRegions) {
      const resources = taggingData
        .filter((i) => i.region === region)
        .map((i) => i.cloudId)
      if (resources.length > 0 && tags.length > 0) {
        const dto = new CreateTagDto(region as AwsRegionsEnum, resources, tags)
        try {
          await this.createTags(credentials as CipherData, dto)
        } catch (e) {
          this.logger.error(e)
        }
        count += resources.length
      }
    }
    return count
  }

  private async createTags(
    credentials: CipherData,
    dto: CreateTagDto,
  ): Promise<CreateTagsCommandOutput> {
    try {
      const decryptedCredentials = await this.securityService.decrypt(
        credentials,
      )

      const { region } = dto
      const client = new EC2Client({
        region,
        credentials: decryptedCredentials,
      })
      const command = new CreateTagsCommand(dto.toAwsParams())
      return await client.send(command)
    } catch (e) {
      throw new BadRequestException(e)
    }
  }

  private async createTagsWithMultiClient(
    credentials: CipherData,
    dto: CreateTagDto,
    resourceType?: ResourceTypeEnum,
    cloudIdentity?: string,
  ): Promise<CreateTagsCommandOutput> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)

    try {
      const { region, resourceArns, tags, resources } = dto
      let client = null
      let command = null
      switch (resourceType) {
        case ResourceTypeEnum.CE_INSTANCE:
        case ResourceTypeEnum.CE_VOLUME:
        case ResourceTypeEnum.CE_NETWORK:
        case ResourceTypeEnum.CE_ELASTIC_IP:
        case ResourceTypeEnum.CE_HOST:
        case ResourceTypeEnum.CE_IMAGE:
        case ResourceTypeEnum.CE_NETWORK_INTERFACE:
        case ResourceTypeEnum.CE_RESERVED_INSTANCE:
        case ResourceTypeEnum.CE_SECURITY_GROUP:
        case ResourceTypeEnum.CE_SNAPSHOT:
        case ResourceTypeEnum.CE_SPOT_INSTANCE:
        case ResourceTypeEnum.CE_SUBNET: {
          client = new EC2Client({ region, credentials: decryptedCredentials })
          command = new CreateTagsCommand(dto.toAwsParams())
          break
        }

        case ResourceTypeEnum.CE_LOAD_BALANCER:
        case ResourceTypeEnum.CE_LOAD_BALANCER_TARGET_GROUP: {
          client = new ElasticLoadBalancingV2Client({
            region,
            credentials: decryptedCredentials,
          })
          command = new AddTagsCommand({
            ResourceArns: resourceArns,
            Tags: tags as unknown as any,
          })
          break
        }

        case ResourceTypeEnum.DB_RDS_SUBNET_GROUP:
        case ResourceTypeEnum.DB_RDS_EVENT_SUBSCRIPTION:
        case ResourceTypeEnum.DB_RDS:
        case ResourceTypeEnum.DB_RDS_CLUSTER_PARAM_GROUP:
        case ResourceTypeEnum.DB_RDS_PARAM_GROUP:
        case ResourceTypeEnum.DB_RDS_INSTANCE:
        case ResourceTypeEnum.DB_RDS_CLUSTER_SNAPSHOT:
        case ResourceTypeEnum.DB_RDS_SECURITY_GROUP:
        case ResourceTypeEnum.DB_RDS_OPTION_GROUP:
        case ResourceTypeEnum.DB_RDS_RESERVED_INSTANCE:
        case ResourceTypeEnum.DB_RDS_SNAPSHOT: {
          client = new RDSClient({ region, credentials: decryptedCredentials })
          command = new AddTagsToResourceCommand({
            ResourceName: resourceArns[0],
            Tags: tags as unknown as any,
          })
          break
        }

        case ResourceTypeEnum.DB_DYNAMODB_TABLE: {
          client = new DynamoDBClient({
            region,
            credentials: decryptedCredentials,
          })
          command = new TagResourceCommand({
            ResourceArn: resourceArns[0],
            Tags: tags as unknown as any,
          })
          break
        }

        case ResourceTypeEnum.STORAGE_FILE: {
          client = new _EFSClient.EFSClient({
            region,
            credentials: decryptedCredentials,
          })
          command = new _EFSClient.CreateTagsCommand({
            FileSystemId: resources[0],
            Tags: tags as unknown as any,
          })
          break
        }

        case ResourceTypeEnum.NETWORK_HEALTH_CHECK: {
          client = new Route53Client({
            region,
            credentials: decryptedCredentials,
          })
          command = new ChangeTagsForResourceCommand({
            ResourceId: resources[0],
            ResourceType: 'healthcheck',
            AddTags: tags as unknown as any,
          })
          break
        }

        case ResourceTypeEnum.NETWORK_HOSTED_ZONE: {
          client = new Route53Client({
            region,
            credentials: decryptedCredentials,
          })
          command = new ChangeTagsForResourceCommand({
            ResourceId: resources[0],
            ResourceType: 'hostedzone',
            AddTags: tags as unknown as any,
          })
          break
        }

        // Route 53 Resolver Rule
        case ResourceTypeEnum.NETWORK_RESOLVER_RULE: {
          client = new Route53ResolverClient({
            region,
            credentials: decryptedCredentials,
          })
          command = new Route53ResolverTagResourceCommand({
            ResourceArn: resourceArns[0],
            Tags: tags as unknown as any,
          })
          break
        }

        // MQ Broker
        case ResourceTypeEnum.MQ_BROKER:
        case ResourceTypeEnum.MQ_CONFIGURATION: {
          client = new MqClient({
            region,
            credentials: decryptedCredentials,
          })
          let mqTag = {}
          tags.forEach((item) => {
            mqTag = {
              ...mqTag,
              [item.Key]: item.Value,
            }
          })
          command = new MqCreateTagsCommand({
            ResourceArn: resourceArns[0],
            Tags: mqTag,
          })
          break
        }

        // Route 53 Resolver Rule
        case ResourceTypeEnum.NETWORK_RESOLVER_ENDPOINT: {
          client = new Route53ResolverClient({
            region,
            credentials: decryptedCredentials,
          })
          command = new Route53ResolverTagResourceCommand({
            ResourceArn: resourceArns[0],
            Tags: tags as unknown as any,
          })
          break
        }

        case ResourceTypeEnum.STORAGE_GLACIER_VAULT: {
          client = new GlacierClient({
            region,
            credentials: decryptedCredentials,
          })
          command = new AddTagsToVaultCommand({
            accountId: cloudIdentity,
            vaultName: resources[0],
            Tags: { [tags[0]?.Key]: tags[0]?.Value },
          })
          break
        }

        // ❌ Deprecated: S3 Tagging, it will overwrite the existing tags
        // Client will lose the tags and has only our tags
        case ResourceTypeEnum.STORAGE_OBJECT: {
          try {
            client = new S3Client({
              region,
              credentials: decryptedCredentials,
            })

            // Get bucket region
            const getLocationCommand = new GetBucketLocationCommand({
              Bucket: resources[0],
            })
            const response = await client.send(getLocationCommand)
            const bucketRegion = response.LocationConstraint

            const listTagCommand = new GetBucketTaggingCommand({
              Bucket: resources[0],
            })
            // If the bucket is in us-east-1, data.LocationConstraint will be undefined. In such cases, you can default to us-east-1.
            const currentRegion = !isEmpty(bucketRegion) ? bucketRegion : region

            const currentClient = new S3Client({
              region: currentRegion,
              credentials: decryptedCredentials,
            })

            // Get existing tags on the bucket
            const tagResponses = await currentClient.send(listTagCommand)

            // Set full tags
            const currentTags = [...tagResponses?.TagSet, ...tags]

            const putTagCommand = new PutBucketTaggingCommand({
              Bucket: resources[0],
              Tagging: { TagSet: currentTags as unknown as any },
            })

            // update tag to S3 bucket
            return await currentClient.send(putTagCommand)
          } catch (e) {
            this.logger.warn(e)
          }
          break
        }

        case ResourceTypeEnum.CONTAINER_K8S_CLUSTER: {
          const tags: Record<string, string> = {}
          dto.tags.forEach((tag) => {
            tags[tag.Key] = tag.Value
          })
          const input: TagResourceCommandInput = {
            resourceArn: resourceArns[0],
            tags,
          }
          command = new EKSTagResourceCommand(input)
          client = new EKSClient({ region, credentials: decryptedCredentials })
          break
        }

        // Elasticache
        case ResourceTypeEnum.DB_ELASTICACHE:
        case ResourceTypeEnum.DB_ELASTICACHE_SNAPSHOT: {
          command = new ElastiCacheAddTagsToResourceCommand({
            ResourceName: resourceArns[0],
            Tags: tags as unknown as any,
          })
          client = new ElastiCacheClient({
            region,
            credentials: decryptedCredentials,
          })
          break
        }
        // Elastic Beanstalk
        case ResourceTypeEnum.ELASTIC_BEANSTALK_ENV:
        case ResourceTypeEnum.ELASTIC_BEANSTALK_VERSION: {
          client = new ElasticBeanstalkClient({
            region,
            credentials: decryptedCredentials,
          })
          command = new UpdateTagsForResourceCommand({
            ResourceArn: resourceArns[0],
            TagsToAdd: tags as unknown as any,
          })
          break
        }
        // Mediapackage
        case ResourceTypeEnum.MEDIAPACKAGE_ASSET:
        case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIAPACKAGE_PACKAGING_GROUP:
        case ResourceTypeEnum.MEDIAPACKAGE_PACKAGING_CONFIGURATION: {
          client = new MediaPackageVodClient({
            region,
            credentials: decryptedCredentials,
          })
          const tagPackageVod = this.convertTagArrayToObject(tags)
          command = new MediapackageVodTagResourceCommand({
            ResourceArn: resourceArns[0],
            Tags: tagPackageVod as unknown as any,
          })
          break
        }
        case ResourceTypeEnum.MEDIAPACKAGE_CHANNEL:
        case ResourceTypeEnum.MEDIAPACKAGE_ORIGIN_ENDPOINT: {
          client = new MediaPackageClient({
            region,
            credentials: decryptedCredentials,
          })
          const tagPackage = this.convertTagArrayToObject(tags)
          command = new MediapackageTagResourceCommand({
            ResourceArn: resourceArns[0],
            Tags: tagPackage as unknown as any,
          })
          break
        }

        // MediaConnect
        case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIACONNECT_FLOW: {
          client = new MediaConnectClient({
            region,
            credentials: decryptedCredentials,
          })
          const tagFlow = this.convertTagArrayToObject(tags)
          command = new MediaConnectTagResourceCommand({
            ResourceArn: resourceArns[0],
            Tags: tagFlow as unknown as any,
          })
          break
        }

        // MediaConnect
        case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIASTORE_CONTAINER: {
          client = new MediaStoreClient({
            region,
            credentials: decryptedCredentials,
          })
          command = new MediaStoreTagResourceCommand({
            Resource: resourceArns[0],
            Tags: tags as unknown as any,
          })
          break
        }

        // MediaTailor
        case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIATAILOR_PLAYBACK_CONFIGURATION: {
          client = new MediaTailorClient({
            region,
            credentials: decryptedCredentials,
          })
          const tagTailor = this.convertTagArrayToObject(tags)
          command = new MediaTailorTagResourceCommand({
            ResourceArn: resourceArns[0],
            Tags: tagTailor as unknown as any,
          })
          break
        }

        // MediaLive
        case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIALIVE_CHANNEL:
        case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIALIVE_INPUT:
        case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIALIVE_INPUT_SECURITY_GROUP: {
          client = new MediaLiveClient({
            region,
            credentials: decryptedCredentials,
          })
          const tagLive = this.convertTagArrayToObject(tags)
          command = new MediaLiveCreateTagsCommand({
            ResourceArn: resourceArns[0],
            Tags: tagLive as unknown as any,
          })
          break
        }

        // CloudFront
        case ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION:
        case ResourceTypeEnum.CDN_AWS_CLOUDFRONT_STREAMING_DISTRIBUTION: {
          client = new CloudFrontClient({
            region,
            credentials: decryptedCredentials,
          })

          command = new CloudFrontCreateTagsCommand({
            Resource: resourceArns[0],
            Tags: {
              Items: tags as unknown as any,
            },
          })
          break
        }

        // KMS
        case ResourceTypeEnum.AWS_KMS_ALIAS:
        case ResourceTypeEnum.AWS_KMS_KEY: {
          client = new KMSClient({
            region,
            credentials: decryptedCredentials,
          })

          const tagKms = this.convertTagKeyTagValue(tags) as unknown as KMSTag[]
          command = new KMSTagResourceCommand({
            KeyId: resourceArns[0],
            Tags: tagKms,
          })
          break
        }

        // ECS
        case ResourceTypeEnum.AWS_ECS_CLUSTER:
        case ResourceTypeEnum.AWS_ECS_CONTAINER_INSTANCE:
        case ResourceTypeEnum.AWS_ECS_TASK_DEFINITION:
        case ResourceTypeEnum.AWS_ECS_TASK:
        case ResourceTypeEnum.AWS_ECS_SERVICE: {
          client = new ECSClient({
            region,
            credentials: decryptedCredentials,
          })
          const ecsTags = this.convertTagLowerCase(tags)
          command = new ECSTagResourceCommand({
            resourceArn: resourceArns[0],
            tags: ecsTags,
          })
          break
        }

        // API gateway
        case ResourceTypeEnum.AWS_API_GATEWAY_ACCOUNT:
        case ResourceTypeEnum.AWS_API_GATEWAY_API_KEY:
        case ResourceTypeEnum.AWS_API_GATEWAY_DOMAIN_NAME:
        case ResourceTypeEnum.AWS_API_GATEWAY_REST_API:
        case ResourceTypeEnum.AWS_API_GATEWAY_STAGE:
        case ResourceTypeEnum.AWS_API_GATEWAY_USAGE_PLAN: {
          client = new APIGatewayClient({
            region,
            credentials: decryptedCredentials,
          })
          const gatewayTags = this.convertKeyValue(tags)
          command = new ApiGatewayTagResourceCommand({
            resourceArn: resourceArns[0],
            tags: gatewayTags,
          })
          break
        }

        // AWS SNS (Topic, Subscription)
        case ResourceTypeEnum.AWS_SNS_TOPIC:
          {
            client = new SNSClient({
              region,
              credentials: decryptedCredentials,
            })
            command = new SNSTagResourceCommand({
              ResourceArn: resourceArns[0],
              Tags: tags as unknown as any,
            })
          }
          break

        // AWS SQS (Queue)
        case ResourceTypeEnum.AWS_SQS_QUEUE:
          {
            // Docs: https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/client/lambda/command/TagResourceCommand/
            client = new SQSClient({
              region,
              credentials: decryptedCredentials,
            })
            command = new SQSTagQueueCommand({
              QueueUrl: resourceArns[0], // resource arn is queue url
              Tags: {
                [tags[0].Key]: tags[0].Value,
              },
            })
          }
          break

        // AWS Lambda Function
        case ResourceTypeEnum.AWS_LAMBDA_FUNCTION:
          {
            // Docs: https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/client/lambda/classes/createtagscommand.html
            client = new LambdaClient({
              region,
              credentials: decryptedCredentials,
            })
            command = new LambdaTagResourceCommand({
              Resource: resourceArns[0],
              Tags: {
                [tags[0].Key]: tags[0].Value,
              },
            })
          }
          break

        // AWS DRS
        case ResourceTypeEnum.AWS_DRS_SOURCE_SERVER:
          {
            // Docs: https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/client/drs/command/TagResourceCommand/
            client = new DrsClient({
              region,
              credentials: decryptedCredentials,
            })
            const drsTags = this.convertTagLowerCase(tags)
            command = new DRSTagResourceCommand({
              resourceArn: resourceArns[0],
              tags: { [drsTags[0].key]: drsTags[0].value },
            })
          }
          break

        case ResourceTypeEnum.AWS_FSX_FILE_SYSTEM:
        case ResourceTypeEnum.AWS_COGNITO_IDENTITY_POOL:
        case ResourceTypeEnum.AWS_COGNITO_USER_POOL:
        case ResourceTypeEnum.AWS_WORKSPACES_WORKSPACE:
        case ResourceTypeEnum.AWS_AMPLIFY_APP:
        case ResourceTypeEnum.AWS_AMPLIFY_DOMAIN:
        case ResourceTypeEnum.AWS_AMPLIFY_BRANCH:
        case ResourceTypeEnum.AWS_CONFIG:
        case ResourceTypeEnum.AWS_SES_DEDICATED_IP_POOL:
        case ResourceTypeEnum.AWS_SES_CONTACT_LIST:
        case ResourceTypeEnum.AWS_SES_CONFIGURATION_SET:
        case ResourceTypeEnum.AWS_SES_IDENTITY:
        case ResourceTypeEnum.AWS_CLOUDWATCH_LOG_GROUP:
        case ResourceTypeEnum.AWS_LIGHTSAIL_INSTANCES:
        case ResourceTypeEnum.AWS_LIGHTSAIL_DATABASES:
        case ResourceTypeEnum.AWS_LIGHTSAIL_DISKS:
        case ResourceTypeEnum.AWS_LIGHTSAIL_BUCKETS:
        case ResourceTypeEnum.AWS_LIGHTSAIL_LOAD_BALANCER:
        case ResourceTypeEnum.AWS_LIGHTSAIL_DISTRIBUTIONS:
        case ResourceTypeEnum.AWS_IAM_ROLE:
        case ResourceTypeEnum.AWS_CLOUDWATCH_ALARM:
        case ResourceTypeEnum.AWS_IAM_POLICY:
        case ResourceTypeEnum.AWS_LIGHTSAIL_CONTAINER:
        case ResourceTypeEnum.AWS_IAM_SERVER_CERTIFICATE:
        case ResourceTypeEnum.AWS_IAM_SAML_PROVIDER:
        case ResourceTypeEnum.AWS_IAM_VIRTUAL_MFA_DEVICE:
        case ResourceTypeEnum.AWS_IAM_INSTANCE_PROFILE:
        case ResourceTypeEnum.AWS_IAM_OPEN_ID_CONNECT_PROVIDER:
        case ResourceTypeEnum.AWS_WAF_V2_IPSET:
        case ResourceTypeEnum.AWS_WAF_V2_WEB_ACL:
        case ResourceTypeEnum.AWS_WAF_V2_RULE_GROUP:
        case ResourceTypeEnum.AWS_WAF_V2_REGEX_PATTERN_SET:
        case ResourceTypeEnum.AWS_OPENSEARCH_DOMAIN:
        case ResourceTypeEnum.AWS_GLUE_CONNECTION:
        case ResourceTypeEnum.AWS_GLUE_DATABASE:
        case ResourceTypeEnum.AWS_GLUE_TABLE:
        case ResourceTypeEnum.AWS_GLUE_SCHEMA_REGISTRY:
        case ResourceTypeEnum.AWS_GLUE_SCHEMA:
        case ResourceTypeEnum.AWS_GLUE_CRAWLER:
        case ResourceTypeEnum.AWS_GLUE_JOB:
        case ResourceTypeEnum.AWS_GLUE_TRIGGER:
        case ResourceTypeEnum.AWS_REDSHIFT_CLUSTER:
        case ResourceTypeEnum.AWS_DMS_CERTIFICATE:
        case ResourceTypeEnum.AWS_DMS_ENDPOINT:
        case ResourceTypeEnum.AWS_DMS_EVENT_SUBSCRIPTION:
        case ResourceTypeEnum.AWS_DMS_REPLICATION_INSTANCE:
        case ResourceTypeEnum.AWS_DMS_REPLICATION_SUBNET_GROUP:
        case ResourceTypeEnum.AWS_DMS_REPLICATION_TASK:
        case ResourceTypeEnum.AWS_CLOUDFORMATION_STACK:
        case ResourceTypeEnum.AWS_EMR:
        case ResourceTypeEnum.AWS_CLOUDFORMATION_STACK_SET: {
          client = new ResourceGroupsTaggingAPI({
            region,
            credentials: decryptedCredentials,
          })

          const params = {
            ResourceARNList: resourceArns,
            Tags: {
              [tags[0].Key]: tags[0].Value,
            },
          }
          command = new TagResourcesCommand(params)
          break
        }

        case ResourceTypeEnum.AWS_ORGANIZATIONS_ACCOUNT:
        case ResourceTypeEnum.AWS_ORGANIZATIONS_ROOT:
        case ResourceTypeEnum.AWS_ORGANIZATIONS_POLICY:
        case ResourceTypeEnum.AWS_ORGANIZATIONS_UNIT: {
          client = new OrganizationsClient({
            region,
            credentials: decryptedCredentials,
          })

          const params = {
            ResourceId: resourceArns[0],
            Tags: [
              {
                Key: tags[0].Key,
                Value: tags[0].Value,
              },
            ],
          }
          command = new OrginazationTagResourceCommand(params)
          break
        }

        case ResourceTypeEnum.AWS_OPENSEARCH_SERVERLESS_COLLECTION: {
          client = new OpenSearchServerlessClient({
            region,
            credentials: decryptedCredentials,
          })

          command = new OpenSearchServerlessTagResourceCommand({
            resourceArn: resourceArns[0],
            tags: [
              {
                key: tags[0].Key,
                value: tags[0].Value,
              },
            ],
          })
          break
        }

        case ResourceTypeEnum.AWS_CLOUDWATCH_EVENT_RULE:
          {
            client = new CloudWatchEventsClient({
              region,
              credentials: decryptedCredentials,
            })
            const params = {
              ResourceARN: resourceArns[0],
              Tags: tags as unknown as any,
            }
            command = new CloudWatchEventsTagResourceCommand(params)
          }
          break

        case ResourceTypeEnum.AWS_TEXTRACT_ADAPTER:
        case ResourceTypeEnum.AWS_TEXTRACT_ADAPTER_VERSION:
          {
            client = new TextractClient({
              region,
              credentials: decryptedCredentials,
            })
            const params = {
              ResourceARN: resourceArns[0],
              Tags: tags as unknown as any,
            }
            command = new TextractTagResourceCommand(params)
          }
          break

        // AWS Redshift
        case ResourceTypeEnum.AWS_REDSHIFT_CLUSTER_PARAMETER_GROUP:
        case ResourceTypeEnum.AWS_REDSHIFT_CLUSTER_SECURITY_GROUP:
        case ResourceTypeEnum.AWS_REDSHIFT_CLUSTER_SUBNET_GROUP:
        case ResourceTypeEnum.AWS_REDSHIFT_HSM_CLIENT_CERTIFICATE:
          {
            client = new RedshiftClient({
              region,
              credentials: decryptedCredentials,
            })
            command = new RedshiftTagResourceCommand({
              ResourceName: resourceArns[0],
              Tags: [
                {
                  Key: tags[0].Key,
                  Value: tags[0].Value,
                },
              ],
            })
          }
          break

        // AWS Document DB
        case ResourceTypeEnum.AWS_DOCUMENT_DB_INSTANCE:
        case ResourceTypeEnum.AWS_DOCUMENT_DB_CLUSTER:
          {
            client = new DocDBClient({
              region,
              credentials: decryptedCredentials,
            })
            command = new DocDBAddTagsToResourceCommand({
              ResourceName: resourceArns[0],
              Tags: tags as unknown as any,
            })
          }
          break

        case ResourceTypeEnum.AWS_SERECT_MANAGER:
          {
            client = new SecretsManagerClient({
              region,
              credentials: decryptedCredentials,
            })
            command = new SerectManagerTagResourceCommand({
              SecretId: resourceArns[0],
              Tags: tags as unknown as any,
            })
          }
          break

        case ResourceTypeEnum.AWS_CLOUDTRAIL:
          {
            client = new CloudTrailClient({
              region,
              credentials: decryptedCredentials,
            })
            command = new CloudTrailTagResourceCommand({
              ResourceId: resourceArns[0],
              TagsList: tags as unknown as any,
            })
          }
          break

        default: {
          this.logger.warn(
            `Not implement tag cloudverse for resource type => ${resourceType}`,
          )
          break
        }
      }

      if (client && command) {
        return await client.send(command)
      }

      return null
    } catch (e) {
      this.logger.error(
        `AWS Tag cloudverse for resource type failed => ${resourceType}, ${e}`,
      )
      return null
    }
  }

  async updateCostAllocationTagsStatus(
    integration: Integration,
    tagKey: string,
  ): Promise<UpdateCostAllocationTagsStatusCommandOutput> {
    try {
      const { credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )

      const client = new CostExplorerClient({
        region: AwsRegionsEnum.VIRGINIA,
        credentials: decryptedCredentials as AwsCredentialsInterface,
      })

      const dto = new UpdateAllocationTagsStatusDto([
        { Status: CostAllocationTagStatus.ACTIVE, TagKey: tagKey },
      ])
      const command = new UpdateCostAllocationTagsStatusCommand(
        dto.toAwsParams(),
      )
      return client.send(command)
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
