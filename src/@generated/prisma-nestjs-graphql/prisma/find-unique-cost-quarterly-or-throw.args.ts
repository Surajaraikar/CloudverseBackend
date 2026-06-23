import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostQuarterlyWhereUniqueInput } from '../cost-quarterly/cost-quarterly-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCostQuarterlyOrThrowArgs {

    @Field(() => CostQuarterlyWhereUniqueInput, {nullable:false})
    @Type(() => CostQuarterlyWhereUniqueInput)
    where!: CostQuarterlyWhereUniqueInput;
}
