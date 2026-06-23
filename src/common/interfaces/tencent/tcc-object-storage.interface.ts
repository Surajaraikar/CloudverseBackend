import { Bucket, IsoDateTime, Region } from 'cos-nodejs-sdk-v5'

// ? See method "GetService" return type at "node_modules/cos-nodejs-sdk-v5/index.d.ts"
export interface TccObjectStorageInterface {
  /** Bucket name in the format of <bucketname-appid>, for example examplebucket-1250000000 */
  Name: Bucket
  /** Bucket location */
  Location: Region
  /** bucket creation time */
  CreationDate: IsoDateTime
}
