import moment from 'moment'
import { CostDailyInterface } from '../../interfaces/cost-daily.interface'

export default function HuaweiCostDailyTransform(
  jobInfoId: number,
  rawData: any,
): CostDailyInterface[] {
  const { currency, cost_data } = rawData
  const transformed = []

  if (cost_data && cost_data.length > 0) {
    cost_data.forEach((data) => {
      const { dimensions, costs } = data

      // Because we only group by resource_id so the dimension will only have 1 element
      const id = dimensions[0]?.value

      // The id has format of: serviceType:resourceType:resourceId:resourceName
      // ex: "hws.service.type.ec2:hws.resource.type.vm:7b4fbf7e-c4ce-45b7-8124-073362cdf974:ecs-46ff"
      const cloudId = id.split(':')[2]

      // Some resource (ex: RDS) have resourceId with format of: "resourceId:resourceType"
      // ex: "2fc05df98d3248cf908130ba8a6fc86ein03.vm"
      // So we need to get the real resourceId

      const cloudIdSplit = cloudId.split('.')[0]

      costs.forEach((cost) => {
        const { time_dimension_value, amount } = cost
        transformed.push({
          cloudId: cloudIdSplit || '',
          jobInfoId,
          startDate: moment(time_dimension_value).utc().toDate(),
          endDate: moment(time_dimension_value).utc().toDate(),
          amount: Number.parseFloat(amount),
          amountInUsd: Number.parseFloat(amount),
          currencyUnit: currency,
        })
      })
    })
  }
  return transformed
}
