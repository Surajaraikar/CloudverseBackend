import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByDepartmentCreateManyInput } from './cost-daily-by-department-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCostDailyByDepartmentArgs {

    @Field(() => [CostDailyByDepartmentCreateManyInput], {nullable:false})
    @Type(() => CostDailyByDepartmentCreateManyInput)
    data!: Array<CostDailyByDepartmentCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
