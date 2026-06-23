import { AzureCredentialsDto } from '../../cloud-auth/azure/dto/credential.dto'
import { AlcCredentialsDto } from '../../cloud-auth/alc/dto/credential.dto'
import { DoCredentialsDto } from '../../../common/dtos/do-credential.dto'
import { GcpCredentialsDto } from '../../../common/dtos/gcp-credentials.dto'
import { AwsCredentialsDto } from '../../../common/dtos/aws-credentials.dto'
import { HuaweiCredentialsDto } from '../../../common/dtos/huawei-credentials.dto'

export const CloudCredentials = {
  AWS: AwsCredentialsDto,
  DO: DoCredentialsDto,
  GCP: GcpCredentialsDto,
  AZURE: AzureCredentialsDto,
  HUAWEI: HuaweiCredentialsDto,
  ALC: AlcCredentialsDto,
}
