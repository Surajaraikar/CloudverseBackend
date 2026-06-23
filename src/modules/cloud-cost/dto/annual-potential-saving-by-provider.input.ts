import { InputType } from '@nestjs/graphql'
import { PotentialSavingCurrentMonthByProviderInput } from './potential-saving-current-month-by-provider.input'

@InputType()
export class AnnualPotentialSavingByProviderInput extends PotentialSavingCurrentMonthByProviderInput {}
