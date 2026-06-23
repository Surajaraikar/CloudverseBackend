import { CloudverseTagKeyEnum } from '@common/enums/cloudverse-tag-key.enum'

export class AssetTaggingHelper {
  static getCloudVerseTagKeys() {
    return Object.values(CloudverseTagKeyEnum)
  }
}
