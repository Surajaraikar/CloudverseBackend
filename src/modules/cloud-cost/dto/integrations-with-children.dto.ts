import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { Field, ObjectType } from '@nestjs/graphql'

interface childrenProps {
  id: number
  provider: string
  name: string
  integrationType: string
  cloudIdentity?: string
}

@ObjectType()
export class IntegrationsWithChildren extends Integration {
  @Field(() => Array, { nullable: true })
  children?: Array<childrenProps>
}
