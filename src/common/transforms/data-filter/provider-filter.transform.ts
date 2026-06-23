import { DataFilterType } from '../../types/data-filter'

export default function ProviderDataFilterTransform(
  data: { provider: string }[],
): DataFilterType[] {
  return data.map((i) => ({ label: i.provider, value: i.provider }))
}
