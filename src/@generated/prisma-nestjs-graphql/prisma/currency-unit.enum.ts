import { registerEnumType } from '@nestjs/graphql';

export enum CurrencyUnit {
    EUR = "EUR",
    USD = "USD",
    SGD = "SGD",
    VND = "VND"
}


registerEnumType(CurrencyUnit, { name: 'CurrencyUnit', description: undefined })
