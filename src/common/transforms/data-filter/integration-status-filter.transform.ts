import { Integration } from '@prisma/client'
import { StringUtils } from '../../../utils'
import { DataFilterType } from '../../types/data-filter'

export default function IntegrationStatusDataFilterTransform(
  data: Integration[],
): DataFilterType[] {
  return data.map((i) => ({
    label: StringUtils.capitalize(i.status),
    value: i.status,
  }))
}
