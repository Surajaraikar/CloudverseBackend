import { Integration } from '@prisma/client'
import { DataFilterType } from '../../types/data-filter'

export default function IntegrationDataFilterTransform(
  data: Integration[],
  extraKeys?: string[],
): DataFilterType[] {
  return data.map((i) => ({
    label: i.name,
    value: i.id,
    variant: {
      ...(extraKeys && extraKeys.length
        ? extraKeys.reduce((acc, key) => ({ ...acc, [key]: i[key] }), {})
        : {}),
    },
  }))
}
