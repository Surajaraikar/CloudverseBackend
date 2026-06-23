import { Field, ObjectType } from '@nestjs/graphql'

/**
 * Service information for frontend
 */
@ObjectType()
export class ServiceInfoEntity {
  @Field(() => String)
  serviceId: string

  @Field(() => String)
  serviceName: string

  @Field(() => [String])
  categories: string[]

  @Field(() => Boolean)
  hasIdleSettings: boolean

  @Field(() => Boolean)
  hasUnderutilizedSettings: boolean

  @Field(() => Boolean)
  hasPurchasePlanningSettings: boolean
}

/**
 * Service group containing multiple services
 */
@ObjectType()
export class ServiceGroupEntity {
  @Field(() => String)
  groupId: string

  @Field(() => String)
  groupName: string

  @Field(() => [ServiceInfoEntity])
  services: ServiceInfoEntity[]
}

/**
 * List of all available services (flat list)
 */
@ObjectType()
export class AvailableServicesEntity {
  @Field(() => [ServiceInfoEntity])
  services: ServiceInfoEntity[]
}

/**
 * List of all available services grouped by category
 */
@ObjectType()
export class GroupedServicesEntity {
  @Field(() => [ServiceGroupEntity])
  groups: ServiceGroupEntity[]
}

