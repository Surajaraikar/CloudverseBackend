import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByDepartmentCreateManyInput } from './cost-monthly-by-department-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCostMonthlyByDepartmentArgs {

    @Field(() => [CostMonthlyByDepartmentCreateManyInput], {nullable:false})
    @Type(() => CostMonthlyByDepartmentCreateManyInput)
    data!: Array<CostMonthlyByDepartmentCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
