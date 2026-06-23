import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostQuarterlyWhereUniqueInput } from './cost-quarterly-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCostQuarterlyArgs {

    @Field(() => CostQuarterlyWhereUniqueInput, {nullable:false})
    @Type(() => CostQuarterlyWhereUniqueInput)
    where!: CostQuarterlyWhereUniqueInput;
}
