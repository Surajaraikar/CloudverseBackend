import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class DatabricksStorageConfigurationScript {
  @Field(() => String)
  storageConfigurationScript: string

  @Field(() => String)
  credentialsConfigurationScript: string
}
