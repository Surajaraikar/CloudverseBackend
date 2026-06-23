import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { Injectable } from '@nestjs/common'
import { ResourceData } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import _ from 'lodash'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import { StringUtils } from '@utils'

@Injectable()
export class IdleRDS extends GenerationBase {
  private replicaSet: ResourceData[] = []
  private normalSet: ResourceData[] = []
  constructor() {
    super(ThresholdType.IdlePaaS, ThresholdCategoryEnum.RDS)
  }

  async generateMany(
    orgId: number,
    jobId: number,
    resourceDataList: ResourceData[],
  ): Promise<void> {
    let replicaIdentifiers: string[] = []
    for (let i = 0; i < resourceDataList.length; i++) {
      if (
        (resourceDataList[i]?.variant as any)?.ReadReplicaDBInstanceIdentifiers
          ?.length > 0
      ) {
        replicaIdentifiers = replicaIdentifiers.concat(
          ((resourceDataList[i]?.variant as any)
            ?.ReadReplicaDBInstanceIdentifiers as string[]) || [],
        )
      }
    }
    this.normalSet = resourceDataList.filter(
      (item) =>
        !replicaIdentifiers.includes(
          ((item?.variant as any)?.DBInstanceIdentifier as string) || '',
        ),
    )
    this.replicaSet = resourceDataList.filter((item) =>
      replicaIdentifiers.includes(
        ((item?.variant as any)?.DBInstanceIdentifier as string) || '',
      ),
    )
    await super.generateMany(orgId, jobId, this.normalSet as ResourceData[])
    await super.generateMany(orgId, jobId, this.replicaSet as ResourceData[])
    this.normalSet = []
    this.replicaSet = []
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.RDS_DELETE
  }

  async getTitle(
    resourceData: ResourceData,
    potentialSaving: number = 0,
  ): Promise<string> {
    let title
    if (
      this.replicaSet
        .map((item) => item?.cloudId)
        .includes(resourceData.cloudId)
    ) {
      title = `Transfer load to primary and {{action}} Idle RDS Replica '{{cloudId}}' to save {{cost}}`
    } else {
      title = `Save {{cost}} by {{action}} Idle RDS '{{cloudId}}'`
    }
    const txt = StringUtils.replaceString(title, {
      '{{cost}}':
        potentialSaving === 0 ? 'cost' : `$${potentialSaving} / Month`,
      '{{cloudId}}': resourceData.cloudId,
      '{{action}}': await this.getActionTitle(resourceData),
    })

    return txt
  }

  async getRules(
    settings,
    resourceData?: ResourceData,
  ): Promise<ThresholdSettingTenantEntity[]> {
    const rules = settings.filter((item) => item.thresholdResource.status)
    return _.sortBy(rules, [(rule) => rule?.thresholdResource?.position])
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.IDLE_RDS
  }
}
