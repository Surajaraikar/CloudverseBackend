import {
  GetObjectCommand,
  ListObjectsCommand,
  ListObjectsCommandOutput,
  S3Client,
} from '@aws-sdk/client-s3'
import { AwsCredentialsInterface } from '@common/interfaces/aws-credentials.interface'
import { Logger } from '@nestjs/common'

namespace AwsS3Utils {
  const logger = new Logger('AwsS3Utils')

  export const checkFolderIsExist = async (
    region: string,
    bucket: string,
    prefix: string,
    credentials?: AwsCredentialsInterface,
  ): Promise<boolean> => {
    const s3Client = new S3Client({
      region: region,
      credentials,
    })
    try {
      const output: ListObjectsCommandOutput = await s3Client.send(
        new ListObjectsCommand({
          Bucket: bucket,
          Prefix: prefix,
          MaxKeys: 1,
        }),
      )

      return !!output?.Contents?.length
    } catch (error) {
      logger.error(error)
    }
    return false
  }

  export const listFilesInFolder = async (
    region: string,
    bucket: string,
    prefix: string,
    credentials?: AwsCredentialsInterface,
  ): Promise<string[]> => {
    const s3Client = new S3Client({
      region: region,
      credentials,
    })
    try {
      const output: ListObjectsCommandOutput = await s3Client.send(
        new ListObjectsCommand({
          Bucket: bucket,
          Prefix: prefix,
        }),
      )

      return output.Contents?.map((content) => content.Key) || []
    } catch (error) {
      logger.error(error)
    }
    return []
  }

  export const readCsvFile = async (
    region: string,
    bucket: string,
    pathFile: string,
  ): Promise<string> => {
    const s3Client = new S3Client({
      region: region,
    })
    try {
      const params = new GetObjectCommand({
        Bucket: bucket,
        Key: pathFile,
      })
      const data = await s3Client.send(params)
      return data.Body.transformToString()
    } catch (error) {
      logger.error(error)
    }
    return ''
  }
}

export default AwsS3Utils
