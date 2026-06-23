import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class DownloadExportCsvEntity {
  @Field(() => String, { nullable: true })
  downloadUrl?: string
}
