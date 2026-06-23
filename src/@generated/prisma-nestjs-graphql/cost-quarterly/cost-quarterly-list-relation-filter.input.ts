import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostQuarterlyWhereInput } from './cost-quarterly-where.input';

@InputType()
export class CostQuarterlyListRelationFilter {

    @Field(() => CostQuarterlyWhereInput, {nullable:true})
    every?: CostQuarterlyWhereInput;

    @Field(() => CostQuarterlyWhereInput, {nullable:true})
    some?: CostQuarterlyWhereInput;

    @Field(() => CostQuarterlyWhereInput, {nullable:true})
    none?: CostQuarterlyWhereInput;
}
