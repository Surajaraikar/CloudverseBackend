import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class InstallAgentCommand {
  @Field(() => String, { nullable: true })
  command: string
}
