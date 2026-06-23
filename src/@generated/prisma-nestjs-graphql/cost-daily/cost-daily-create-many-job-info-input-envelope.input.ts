import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyCreateManyJobInfoInput } from './cost-daily-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class CostDailyCreateManyJobInfoInputEnvelope {

    @Field(() => [CostDailyCreateManyJobInfoInput], {nullable:false})
    @Type(() => CostDailyCreateManyJobInfoInput)
    data!: Array<CostDailyCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
