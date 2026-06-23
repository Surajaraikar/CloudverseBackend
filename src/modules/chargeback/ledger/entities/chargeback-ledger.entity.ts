import { Field, Float, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class ChargebackLedgerRowEntity {
  @Field(() => String)
  recipient: string

  @Field(() => Float)
  usage: number

  @Field(() => Float)
  allocation: number

  @Field(() => Float)
  credits: number

  @Field(() => Float)
  totalBefore: number

  @Field(() => Float)
  netAfter: number
}

@ObjectType()
export class ChargebackLedgerTotalsEntity {
  @Field(() => Float)
  usage: number

  @Field(() => Float)
  allocation: number

  @Field(() => Float)
  credits: number

  @Field(() => Float)
  totalBefore: number

  @Field(() => Float)
  netAfter: number
}

@ObjectType()
export class ChargebackLedgerEntity {
  @Field(() => [ChargebackLedgerRowEntity])
  nodes: ChargebackLedgerRowEntity[]

  @Field(() => ChargebackLedgerTotalsEntity)
  totals: ChargebackLedgerTotalsEntity

  @Field(() => Int)
  totalCount: number

  @Field(() => Int)
  page: number

  @Field(() => Int)
  limit: number
}

