import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByDepartmentUpdateManyMutationInput } from './cost-daily-by-department-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CostDailyByDepartmentWhereInput } from './cost-daily-by-department-where.input';

@ArgsType()
export class UpdateManyCostDailyByDepartmentArgs {

    @Field(() => CostDailyByDepartmentUpdateManyMutationInput, {nullable:false})
    @Type(() => CostDailyByDepartmentUpdateManyMutationInput)
    data!: CostDailyByDepartmentUpdateManyMutationInput;

    @Field(() => CostDailyByDepartmentWhereInput, {nullable:true})
    @Type(() => CostDailyByDepartmentWhereInput)
    where?: CostDailyByDepartmentWhereInput;
}
