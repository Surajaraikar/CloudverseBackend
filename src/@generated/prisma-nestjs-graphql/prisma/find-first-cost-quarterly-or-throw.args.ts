import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostQuarterlyWhereInput } from '../cost-quarterly/cost-quarterly-where.input';
import { Type } from 'class-transformer';
import { CostQuarterlyOrderByWithRelationInput } from '../cost-quarterly/cost-quarterly-order-by-with-relation.input';
import { CostQuarterlyWhereUniqueInput } from '../cost-quarterly/cost-quarterly-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostQuarterlyScalarFieldEnum } from '../cost-quarterly/cost-quarterly-scalar-field.enum';

@ArgsType()
export class FindFirstCostQuarterlyOrThrowArgs {

    @Field(() => CostQuarterlyWhereInput, {nullable:true})
    @Type(() => CostQuarterlyWhereInput)
    where?: CostQuarterlyWhereInput;

    @Field(() => [CostQuarterlyOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostQuarterlyOrderByWithRelationInput>;

    @Field(() => CostQuarterlyWhereUniqueInput, {nullable:true})
    cursor?: CostQuarterlyWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CostQuarterlyScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CostQuarterlyScalarFieldEnum>;
}
