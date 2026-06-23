import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyCreateManyJobInfoInput } from './cost-weekly-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class CostWeeklyCreateManyJobInfoInputEnvelope {

    @Field(() => [CostWeeklyCreateManyJobInfoInput], {nullable:false})
    @Type(() => CostWeeklyCreateManyJobInfoInput)
    data!: Array<CostWeeklyCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
