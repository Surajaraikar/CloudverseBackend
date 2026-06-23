import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByDepartmentCreateManyJobInfoInput } from './cost-weekly-by-department-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class CostWeeklyByDepartmentCreateManyJobInfoInputEnvelope {

    @Field(() => [CostWeeklyByDepartmentCreateManyJobInfoInput], {nullable:false})
    @Type(() => CostWeeklyByDepartmentCreateManyJobInfoInput)
    data!: Array<CostWeeklyByDepartmentCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
