import { Field, Int, ObjectType, OmitType } from '@nestjs/graphql'
import { Integration } from '../../@generated/prisma-nestjs-graphql/integration/integration.model'
import { ManageStatus } from '@common/constants/resource-status.constant'

@ObjectType()
class ChildrenIntegrationSafeOutput extends OmitType(Integration, [
  'credentials',
]) {
  @Field(() => String, { nullable: true })
  manageStatus?: ManageStatus
}

@ObjectType()
class MasterIntegrationSafeOutput {
  @Field(() => String, { nullable: true })
  name?: string

  @Field(() => Int, { nullable: true })
  id?: number
}

@ObjectType()
export class IntegrationSafeOutput extends ChildrenIntegrationSafeOutput {
  @Field(() => [ChildrenIntegrationSafeOutput], { nullable: true })
  children?: Array<ChildrenIntegrationSafeOutput>

  @Field(() => MasterIntegrationSafeOutput, { nullable: true })
  masterAccount?: MasterIntegrationSafeOutput
}
