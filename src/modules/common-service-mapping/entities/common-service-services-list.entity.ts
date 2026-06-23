import { Field, ObjectType, Float } from '@nestjs/graphql'
import { CloudProvider } from '@prisma/client'

@ObjectType()
export class ServicesCostObj {
  @Field(() => String)
  name: string

  @Field(() => Float)
  cost: number

  @Field(() => String)
  provider: CloudProvider
}

@ObjectType()
export class CommonServiceServicesListEntity {
  @Field(() => [ServicesCostObj], { nullable: false })
  servicesCost: ServicesCostObj[]
}
