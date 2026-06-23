import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostQuarterlyUpdateInput } from './cost-quarterly-update.input';
import { Type } from 'class-transformer';
import { CostQuarterlyWhereUniqueInput } from './cost-quarterly-where-unique.input';

@ArgsType()
export class UpdateOneCostQuarterlyArgs {

    @Field(() => CostQuarterlyUpdateInput, {nullable:false})
    @Type(() => CostQuarterlyUpdateInput)
    data!: CostQuarterlyUpdateInput;

    @Field(() => CostQuarterlyWhereUniqueInput, {nullable:false})
    @Type(() => CostQuarterlyWhereUniqueInput)
    where!: CostQuarterlyWhereUniqueInput;
}
