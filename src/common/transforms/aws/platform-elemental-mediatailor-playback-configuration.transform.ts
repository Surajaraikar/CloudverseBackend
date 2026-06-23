import * as ArnUtils from '@aws-sdk/util-arn-parser'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { AwsPlatformElementalMediaTailorPlaybackConfigurationInterface } from '@modules/cloud-resources/platform/elemental-mediatailor-playback-configuration/aws/aws.elemental-mediatailor-playback-configuration.service'

export default function AwsPlatformElementalMediaTailorPlaybackConfigurationTransform(
  playbackConfiguration: AwsPlatformElementalMediaTailorPlaybackConfigurationInterface,
): ResourceDataInterface {
  const { Name, PlaybackConfigurationArn } = playbackConfiguration

  const regionId = ArnUtils.parse(PlaybackConfigurationArn)?.region

  return {
    cloudId: PlaybackConfigurationArn,
    name: Name,
    variant: playbackConfiguration,
    regionId,
  }
}
