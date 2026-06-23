import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByDepartmentCreateManyJobInfoInput } from './cost-daily-by-department-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class CostDailyByDepartmentCreateManyJobInfoInputEnvelope {

    @Field(() => [CostDailyByDepartmentCreateManyJobInfoInput], {nullable:false})
    @Type(() => CostDailyByDepartmentCreateManyJobInfoInput)
    data!: Array<CostDailyByDepartmentCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
