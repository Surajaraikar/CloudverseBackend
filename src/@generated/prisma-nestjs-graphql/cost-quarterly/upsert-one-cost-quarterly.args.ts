import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostQuarterlyWhereUniqueInput } from './cost-quarterly-where-unique.input';
import { Type } from 'class-transformer';
import { CostQuarterlyCreateInput } from './cost-quarterly-create.input';
import { CostQuarterlyUpdateInput } from './cost-quarterly-update.input';

@ArgsType()
export class UpsertOneCostQuarterlyArgs {

    @Field(() => CostQuarterlyWhereUniqueInput, {nullable:false})
    @Type(() => CostQuarterlyWhereUniqueInput)
    where!: CostQuarterlyWhereUniqueInput;

    @Field(() => CostQuarterlyCreateInput, {nullable:false})
    @Type(() => CostQuarterlyCreateInput)
    create!: CostQuarterlyCreateInput;

    @Field(() => CostQuarterlyUpdateInput, {nullable:false})
    @Type(() => CostQuarterlyUpdateInput)
    update!: CostQuarterlyUpdateInput;
}
