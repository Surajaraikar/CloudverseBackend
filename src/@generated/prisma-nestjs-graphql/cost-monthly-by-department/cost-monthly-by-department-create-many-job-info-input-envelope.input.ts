import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByDepartmentCreateManyJobInfoInput } from './cost-monthly-by-department-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class CostMonthlyByDepartmentCreateManyJobInfoInputEnvelope {

    @Field(() => [CostMonthlyByDepartmentCreateManyJobInfoInput], {nullable:false})
    @Type(() => CostMonthlyByDepartmentCreateManyJobInfoInput)
    data!: Array<CostMonthlyByDepartmentCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
