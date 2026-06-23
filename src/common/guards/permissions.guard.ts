import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
} from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { HttpUtils } from '../../utils'
import { HttpRequestHeaders } from '@utils/http.utils'
import { PERMISSIONS_KEY } from '../decorators/permissions.decorator'
import { GqlContextType, GqlExecutionContext } from '@nestjs/graphql'

export const ACTION = {
  ADD: 'add',
  VIEW: 'view',
  MODIFY: 'modify',
  DELETE: 'delete',
  ACTIVATE: 'activate',
  DEACTIVATE: 'deactivate',
  RUN: 'run',
}

export const RESOURCE = {
  USER: 'user',
  ACCOUNT: 'account',
  POLICY: 'policy',
  ORGANIZATION: 'organization',
  NAVIGATOR_HOME: 'navigator:home',
  NAVIGATOR_ASSETS: 'navigator:assets',
  NAVIGATOR_PRODUCT: 'navigator:product',
  NAVIGATOR_COST: 'navigator:cost',
  NAVIGATOR_GOVERNANCE: 'navigator:governance',
  NAVIGATOR_RECOMMENDATIONS: 'navigator:recommendations',
  NAVIGATOR_NOTIFICATIONS: 'navigator:notifications',
  NAVIGATOR_HELP: 'navigator:help',
  NAVIGATOR_SETTINGS: 'navigator:settings',
  NAVIGATOR_SETUP_WIZARD: 'navigator:setup-wizard',
  ASSETS_OVERVIEW: 'assets:overview',
  ASSETS_LIST_VIEW: 'assets:list-view',
  ASSETS_DETAILS: 'assets:details',
  COST_OVERVIEW: 'cost:overview',
  COST_OVERTIME: 'cost:overtime',
  COST_DRIVERS: 'cost:drivers',
  PRODUCT: 'product',
  ALARM: 'alarm',
  BUDGET: 'budget',
  NOTIFICATION: 'notification',
  JOB: 'job',
  RECOMMENDATION: 'recommendation',
  THRESHOLD_SETTING_TENANT: 'threshold-setting-tenant',
  COMMON_SERVICE: 'common-service',
  SAVINGS_MANAGEMENT: 'savings-management',
  ALLOCATION_MANAGEMENT: 'allocation-management',
  REPORT: 'report',
  INTEGRATION: 'integration',
  COST_ANOMALY: 'cost:anomaly',
}

const RESOURCE_NAME_MAPPING = {
  product: 'perspective',
}

interface EvaluateUserInput {
  userId: number | string
  organizationId: number | string
  scope: string
  resource: string
}

interface EvaluateUserOutput {
  result: boolean
}

interface RequestHeaders {
  'x-user-id': string
  'x-user-email': string
  'x-org-id': string
  authorization: string
}

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const { scope, resource } = this.reflector.getAllAndOverride<{
      scope: string
      resource: string
    }>(PERMISSIONS_KEY, [context.getHandler(), context.getClass()])

    let req
    if (context.getType<GqlContextType>() === 'graphql') {
      req = GqlExecutionContext.create(context).getContext().req
    } else {
      req = context.switchToHttp().getRequest()
    }
    const headers = req.headers
    const requestHeaders: RequestHeaders = {
      'x-user-id': headers['x-user-id'],
      'x-user-email': headers['x-user-email'],
      'x-org-id': headers['x-org-id'],
      authorization: headers.authorization,
    }

    const evaluateUserInput: EvaluateUserInput = {
      userId: requestHeaders['x-user-id'],
      organizationId: requestHeaders['x-org-id'],
      scope,
      resource,
    }

    const { result }: EvaluateUserOutput = await HttpUtils.postJson(
      process.env.PLATFORM_IAM_EVALUATE_URL,
      evaluateUserInput,
      {
        ...requestHeaders,
        ...HttpUtils.remakeTxHeader(headers),
      } as unknown as HttpRequestHeaders,
    )

    if (!result) {
      const resourceName = RESOURCE_NAME_MAPPING[resource] || resource
      throw new ForbiddenException(
        `Permission denied on ${resourceName.replace(/:/g, ' ')} ${scope}`,
      )
    }

    return result
  }
}
