import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByDepartmentCreateManyInput } from './cost-weekly-by-department-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCostWeeklyByDepartmentArgs {

    @Field(() => [CostWeeklyByDepartmentCreateManyInput], {nullable:false})
    @Type(() => CostWeeklyByDepartmentCreateManyInput)
    data!: Array<CostWeeklyByDepartmentCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
