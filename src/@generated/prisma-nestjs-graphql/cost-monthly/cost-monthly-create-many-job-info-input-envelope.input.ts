import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyCreateManyJobInfoInput } from './cost-monthly-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class CostMonthlyCreateManyJobInfoInputEnvelope {

    @Field(() => [CostMonthlyCreateManyJobInfoInput], {nullable:false})
    @Type(() => CostMonthlyCreateManyJobInfoInput)
    data!: Array<CostMonthlyCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
