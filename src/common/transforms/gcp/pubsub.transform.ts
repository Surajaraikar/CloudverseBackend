import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function GcpPubSubTransform(pubsub: any): ResourceDataInterface {
  const { name } = pubsub
  return {
    cloudId: name,
    name: name,
    variant: pubsub,
  }
}
