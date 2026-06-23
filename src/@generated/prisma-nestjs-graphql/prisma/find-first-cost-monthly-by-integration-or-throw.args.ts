import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByIntegrationWhereInput } from '../cost-monthly-by-integration/cost-monthly-by-integration-where.input';
import { Type } from 'class-transformer';
import { CostMonthlyByIntegrationOrderByWithRelationInput } from '../cost-monthly-by-integration/cost-monthly-by-integration-order-by-with-relation.input';
import { CostMonthlyByIntegrationWhereUniqueInput } from '../cost-monthly-by-integration/cost-monthly-by-integration-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CostMonthlyByIntegrationScalarFieldEnum } from '../cost-monthly-by-integration/cost-monthly-by-integration-scalar-field.enum';

@ArgsType()
export class FindFirstCostMonthlyByIntegrationOrThrowArgs {

    @Field(() => CostMonthlyByIntegrationWhereInput, {nullable:true})
    @Type(() => CostMonthlyByIntegrationWhereInput)
    where?: CostMonthlyByIntegrationWhereInput;

    @Field(() => [CostMonthlyByIntegrationOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CostMonthlyByIntegrationOrderByWithRelationInput>;

    @Field(() => CostMonthlyByIntegrationWhereUniqueInput, {nullable:true})
    cursor?: CostMonthlyByIntegrationWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CostMonthlyByIntegrationScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CostMonthlyByIntegrationScalarFieldEnum>;
}
