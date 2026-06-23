import { Field, ArgsType } from '@nestjs/graphql'
import {
  ProductReportFrequency,
  ProductReportFileFormat,
  ProductReportGroupBy,
} from '@modules/product-mapping/dto/product-report.dto'

@ArgsType()
export class NewlyAddedAssetsReportDto {
  @Field(() => ProductReportFrequency, {
    defaultValue: ProductReportFrequency.DAILY,
  })
  frequency: ProductReportFrequency = ProductReportFrequency.DAILY

  @Field(() => ProductReportGroupBy, {
    defaultValue: ProductReportGroupBy.COST,
  })
  groupBy: ProductReportGroupBy = ProductReportGroupBy.COST

  @Field(() => ProductReportFileFormat, {
    defaultValue: ProductReportFileFormat.PDF,
  })
  type: ProductReportFileFormat = ProductReportFileFormat.PDF

  @Field(() => Date)
  date: Date
}
