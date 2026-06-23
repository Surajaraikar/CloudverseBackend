import { CloudProvider } from '@prisma/client'
import { ErrorMessage } from '../common/constants/error-message.constant'
import { BadRequestException } from '@nestjs/common'

namespace ErrorMessageUtils {
  export const getExistedIntegrationErrorMessage = (
    provider: CloudProvider,
  ): string => {
    switch (provider) {
      case CloudProvider.GCP:
        return ErrorMessage.GCP_INTEGRATION_PROJECT_EXISTED
      case CloudProvider.AWS:
        return ErrorMessage.AWS_INTEGRATION_ACCOUNT_EXISTED
      case CloudProvider.DO:
        return ErrorMessage.DO_INTEGRATION_ACCOUNT_EXISTED
      case CloudProvider.AZURE:
        return ErrorMessage.AZURE_INTEGRATION_ACCOUNT_EXISTED
      default:
        throw new BadRequestException(ErrorMessage.INVALID_PROVIDER)
    }
  }
}

export default ErrorMessageUtils
