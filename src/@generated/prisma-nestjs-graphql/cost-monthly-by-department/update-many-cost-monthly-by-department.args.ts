import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByDepartmentUpdateManyMutationInput } from './cost-monthly-by-department-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CostMonthlyByDepartmentWhereInput } from './cost-monthly-by-department-where.input';

@ArgsType()
export class UpdateManyCostMonthlyByDepartmentArgs {

    @Field(() => CostMonthlyByDepartmentUpdateManyMutationInput, {nullable:false})
    @Type(() => CostMonthlyByDepartmentUpdateManyMutationInput)
    data!: CostMonthlyByDepartmentUpdateManyMutationInput;

    @Field(() => CostMonthlyByDepartmentWhereInput, {nullable:true})
    @Type(() => CostMonthlyByDepartmentWhereInput)
    where?: CostMonthlyByDepartmentWhereInput;
}
