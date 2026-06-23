import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByDepartmentUpdateManyMutationInput } from './cost-weekly-by-department-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CostWeeklyByDepartmentWhereInput } from './cost-weekly-by-department-where.input';

@ArgsType()
export class UpdateManyCostWeeklyByDepartmentArgs {

    @Field(() => CostWeeklyByDepartmentUpdateManyMutationInput, {nullable:false})
    @Type(() => CostWeeklyByDepartmentUpdateManyMutationInput)
    data!: CostWeeklyByDepartmentUpdateManyMutationInput;

    @Field(() => CostWeeklyByDepartmentWhereInput, {nullable:true})
    @Type(() => CostWeeklyByDepartmentWhereInput)
    where?: CostWeeklyByDepartmentWhereInput;
}
