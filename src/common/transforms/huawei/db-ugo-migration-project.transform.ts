import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function HuaweiUgoEvaluationProjectTransform(
  ugo: any,
): ResourceDataInterface {
  const { id, name, created_time, regionId, migration_project_status } = ugo
  return {
    cloudId: id,
    name,
    variant: ugo,
    regionId,
    resourceCreatedTime: new Date(created_time),
    resourceState:
      (migration_project_status &&
        ResourceStateMapper.UGO_MIGRATION_PROJECT.HUAWEI[
          migration_project_status.toLocaleUpperCase()
        ]) ||
      ResourceDataState.UNKNOWN,
  }
}
