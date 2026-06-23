import { IsNotEmpty, IsString, Validate } from 'class-validator'
import { PrivateKeyRule } from '../validators/private-key.validator'
import { Transform } from 'class-transformer'

export class GcpHierarchyCredentialsDto {
  @IsNotEmpty()
  @IsString()
  client_email: string

  @IsNotEmpty()
  @Transform(({ value }) => {
    // Private key must be base64 encoded before
    const decoded = Buffer.from(value, 'base64').toString()
    return decoded.split('\\n').join('\n')
  })
  @Validate(PrivateKeyRule)
  clientSecret: string

  @IsNotEmpty()
  @IsString()
  billingAccountId: string
}
