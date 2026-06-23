import { Field, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class CurConfigDetailEntity {
  @Field(() => Int)
  integrationId: number

  @Field(() => String, { nullable: true })
  bucketName?: string

  @Field(() => String, { nullable: true })
  bucketRegion?: string

  @Field(() => String, { nullable: true })
  reportPrefix?: string

  @Field(() => String, { nullable: true })
  reportName?: string

  @Field(() => String, { nullable: true })
  curType?: string

  @Field(() => String, { nullable: true })
  name?: string

  @Field(() => String, { nullable: true })
  storageAccount?: string

  @Field(() => String, { nullable: true })
  storageContainer?: string

  @Field(() => String, { nullable: true })
  storageDirectory?: string

  @Field(() => String, { nullable: true })
  type?: string
}
