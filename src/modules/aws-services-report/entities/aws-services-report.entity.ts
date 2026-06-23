import { NetworkAcl, RouteTable, Subnet, Vpc } from '@aws-sdk/client-ec2'
import {
  Listener,
  LoadBalancer,
  Rule,
  TargetGroup,
  TargetHealthDescription,
} from '@aws-sdk/client-elastic-load-balancing-v2'
import {
  ListTargetsByRuleCommandOutput,
  Target,
  Rule as EbRule,
} from '@aws-sdk/client-eventbridge'
import { AliasListEntry, KeyListEntry, KeyMetadata } from '@aws-sdk/client-kms'
import {
  EventSourceMappingConfiguration,
  FunctionConfiguration,
} from '@aws-sdk/client-lambda'
import { DBProxy, DBProxyTarget } from '@aws-sdk/client-rds'

export class AwsServicesReportEntity {}

export interface LambdaReport extends FunctionConfiguration {
  EventSourceMapping: EventSourceMappingConfiguration[]
}

export interface KMSReport extends KeyListEntry {
  KeyMetadata: KeyMetadata
  AliasList: AliasListEntry[]
}

export interface EventBridgeReport extends EbRule {
  Target: Target[]
}
export interface VpcDetail extends Vpc {
  NetworkAcl: NetworkAcl[]
  RouteTable: RouteTable[]
}

export interface SubnetDetail extends Subnet {
  NetworkAcl: NetworkAcl[]
  RouteTable: RouteTable[]
}

export interface LoadBalancerReport extends LoadBalancer {
  Listeners?: ElbListenerReport[]
  TargetGroups?: ElbTargetGroupReport[]
}

export interface ElbListenerReport extends Listener {
  Rules?: Rule[]
}

export interface EbRuleTargetReport extends Target {
  Detail?: ListTargetsByRuleCommandOutput
}

export interface EbRuleReport extends EbRule {
  Targets?: Target[]
}

export interface ElbTargetGroupReport extends TargetGroup {
  TargetHealthDescriptions?: TargetHealthDescription[]
}

export interface RdsProxiesWithTargetGroup extends DBProxy {
  TargetGroups?: DBProxyTarget[]
}

export enum ReportServiceType {
  Lambda = 'Lambda',
  SecurityGroups = 'SecurityGroups',
  EC2 = 'EC2',
  LoadBalancer = 'Load Balancer',
  RDS = 'RDS',
  KMS = 'KMS',
  ElasticIP = 'ElasticIP',
  S3 = 'S3',
  Route53 = 'Route 53',
  VPC = 'VPC',
  Subnet = 'Subnet',
  RestApiGateway = 'Rest API Gateway',
  HttpWebhookApiGateway = 'Http/Webhook API Gateway',
  EventBridge = 'Event Bridge',
  Backup = 'Backup',
  Volume = 'Volume',
  SecretManager = 'Secret Manager',
}
