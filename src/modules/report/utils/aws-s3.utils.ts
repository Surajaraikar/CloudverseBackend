import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  GetObjectCommandInput,
} from '@aws-sdk/client-s3'
import { Logger } from '@nestjs/common'
import { createHash } from 'crypto'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'

namespace AwsS3Utils {
  const region = process.env.AWS_S3_REGION
  const bucket = process.env.AWS_S3_BUCKET

  const client = new S3Client({
    region: region,
    credentials: {
      accessKeyId: process.env.AWS_S3_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_S3_SECRET_ACCESS_KEY,
    },
  })

  const generateKey = (fileName: string): string => {
    const hash = createHash('sha256')
    const hashedStr = hash
      .update(`report-temp-${fileName}-${Date.now()}`, 'utf-8')
      .digest('hex')
    return hashedStr
  }

  export const uploadThenGetSignedUrl = async (
    fileBuffer: Buffer,
    contentType: string,
    fileName?: string,
  ): Promise<{ success: boolean; url?: string; key?: string }> => {
    const key = generateKey(fileName)

    const uploadParams = {
      Bucket: bucket,
      Key: key,
      Body: fileBuffer,
      ContentType: contentType,
    }

    try {
      const command = new PutObjectCommand(uploadParams)
      await client.send(command)
      const url = await getFile(key, fileName)
      return { success: true, url, key }
    } catch (error) {
      Logger.error(error)
      return { success: false }
    }
  }

  export const createBucketFolder = async (
    bucketName: string,
    folderPath: string,
  ) => {
    try {
      await client.send(
        new PutObjectCommand({
          Bucket: bucketName,
          Key: `${folderPath}/`,
          Body: '',
        }),
      )
    } catch (error) {
      console.error('Error creating bucket folder', error)
    }
  }

  export const getFile = async (
    key: string,
    fileName?: string,
  ): Promise<string> => {
    const cmdInput: GetObjectCommandInput = {
      Bucket: bucket,
      Key: key,
    }
    if (fileName) {
      cmdInput.ResponseContentDisposition = `attachment; filename="${fileName}"`
    }

    const cmd = new GetObjectCommand(cmdInput)

    return getSignedUrl(client, cmd, { expiresIn: 3600 })
  }
}

export default AwsS3Utils
