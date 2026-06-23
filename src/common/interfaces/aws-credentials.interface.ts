export interface AwsCredentialsInterface {
  accessKeyId: string
  secretAccessKey: string
  sessionToken: string | null | undefined
  expiration: Date | null | undefined
}
