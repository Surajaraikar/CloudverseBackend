import { CryptoUtils } from '../utils'
import {PermissionType} from '@common/enums/permission-type.enum'

namespace CloudformUtils {
  export const getCloudfromUri = (
    id: number,
    name: string,
    params: any,
  ): string => {

    const { stackName, stackTemplateType } = params
    const host =
      'https://us-east-1.console.aws.amazon.com/cloudformation/home?region=us-east-1#/stacks/quickcreate'
    const pattern = `templateURL=${getTemplateUrlByType(stackTemplateType)}&stackName=${
      stackName || getStackName()
    }&param_CloudverseHandshakeID=${getHandShakeId()}&param_CloudverseID=${id}&param_IntegrationName=${name}&param_CloudversePingbackArn=${getPingBackArn()}&param_CloudverseDomain=${getPingBackDomain()}&param_CloudverseIamRole=${getRootIamRole()}`
    return `${host}/?${pattern}`
  }

  export const getPingBackArn = (): string => {
    return process.env.SERVER_PING_BACK_ARN
  }

  export const getTemplateUrl = (): string => {
    return process.env.TEMPLATE_URL
  }

  export const getTemplateUrlByType = (templateType: PermissionType): string => {
  const base = process.env.TEMPLATE_URL_BASE||'https://cloudverse-public.s3.ap-southeast-1.amazonaws.com/cloudverse-integration'
  switch (templateType) {
    case PermissionType.BASIC: return `${base}/20250721-permission-basic.json`
    case PermissionType.SCHEDULER: return `${base}/20250721-permission-scheduling.json`
    case PermissionType.AUTOMATION: return `${base}/20250721-permission-automation.json`
    default: return `${base}/20250721-permission-basic.json`
  }
}

  export const getPingBackDomain = (): string => {
    return process.env.SERVER_PING_BACK_DOMAIN
  }

  export const getRootIamRole = (): string => {
    return process.env.ROOT_IAM_ROLE
  }

  export const getStackName = (prefix = 'ConnectToCloudverse') => {
    const timestamp = new Date().getTime()
    return `${prefix}${CryptoUtils.randomNumber(1000, 9999)}-${timestamp}`
  }

  export const getHandShakeId = (len = 22): string => {
    let result = ''
    const characters =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    const charactersLength = characters.length
    for (let i = 0; i < len; i++) {
      result += characters.charAt(
        Math.floor(CryptoUtils.randomNumber(0, charactersLength)),
      )
    }
    return result
  }
}

export default CloudformUtils
