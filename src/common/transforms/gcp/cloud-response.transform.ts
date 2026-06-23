import { ArrayUtils } from '../../../utils'

export default async function GcpTransformResultsAsyncToArray(
  resultsAsync: AsyncIterable<any>,
  key,
): Promise<any[]> {
  let res = []
  const ZONE_INDEX = 0
  const INSTANCE_DATA_INDEX = 1
  for await (const record of resultsAsync) {
    if (!ArrayUtils.isEmpty(record[INSTANCE_DATA_INDEX][key])) {
      const newInstancesData = record[INSTANCE_DATA_INDEX][key].map((item) => ({
        ...item,
        zone: record[ZONE_INDEX],
      }))
      res = res.concat(newInstancesData)
    }
  }
  return res
}
