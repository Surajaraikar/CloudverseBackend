import { Field, ArgsType, Int, registerEnumType } from '@nestjs/graphql'

export enum ProductReportFrequency {
  DAILY = 'DAILY',
  WEEKLY = 'WEEKLY',
  MONTHLY = 'MONTHLY',
}

registerEnumType(ProductReportFrequency, {
  name: 'ProductReportFrequency',
  description: 'Frequency of product report',
})

export enum ProductReportFileFormat {
  PDF = 'pdf',
  CSV = 'csv',
}

export type PerspectiveByIntegration = {
  id: number
  name: string
  canFetchFromBillingTable: boolean
  owner?: string
  integrationId: number
  integrationName: string
}

export enum ProductReportGroupBy {
  PROVIDER = 'PROVIDER',
  ACCOUNT = 'ACCOUNT',
  REGION = 'REGION',
  CATEGORY = 'CATEGORY',
  COST = 'COST',
}

registerEnumType(ProductReportFileFormat, {
  name: 'ProductReportFileFormat',
  description: 'File format of product report',
})

registerEnumType(ProductReportGroupBy, {
  name: 'ProductReportGroupBy',
  description: 'Group by of product report',
})

@ArgsType()
export class ProductReportDto {
  @Field(() => Int)
  productId: number

  @Field(() => ProductReportFrequency, {
    defaultValue: ProductReportFrequency.DAILY,
  })
  frequency: ProductReportFrequency = ProductReportFrequency.DAILY

  @Field(() => ProductReportFileFormat, {
    defaultValue: ProductReportFileFormat.PDF,
  })
  type: ProductReportFileFormat = ProductReportFileFormat.PDF

  @Field(() => Date)
  fromDate: Date

  @Field(() => Date)
  toDate: Date

  @Field(() => ProductReportGroupBy, {
    defaultValue: ProductReportGroupBy.COST,
  })
  groupBy: ProductReportGroupBy = ProductReportGroupBy.COST
}
