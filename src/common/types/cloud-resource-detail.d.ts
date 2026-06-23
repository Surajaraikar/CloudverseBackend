import {
  Integration,
  JobInfo,
  RegionMapping,
  ResourceData,
  ResourceType,
  ResourceCategory,
  UtilizationChart,
} from '@prisma/client'

export type PrismaResourceDataDetail = ResourceData & {
  jobInfo: JobInfo & {
    resourceType: ResourceType & {
      category: ResourceCategory
      utilChart: UtilizationChart[]
    }
  } & {
    integration: Integration
  }
} & {
  region: RegionMapping
}
