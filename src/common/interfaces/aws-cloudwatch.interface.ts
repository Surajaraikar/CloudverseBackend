import { LogGroup } from '@aws-sdk/client-cloudwatch-logs'

export interface IAwsCloudWatchLogGroup extends LogGroup {
  logGroupArn: string
}
