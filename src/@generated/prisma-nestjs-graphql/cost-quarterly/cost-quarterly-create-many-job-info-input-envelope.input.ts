import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostQuarterlyCreateManyJobInfoInput } from './cost-quarterly-create-many-job-info.input';
import { Type } from 'class-transformer';

@InputType()
export class CostQuarterlyCreateManyJobInfoInputEnvelope {

    @Field(() => [CostQuarterlyCreateManyJobInfoInput], {nullable:false})
    @Type(() => CostQuarterlyCreateManyJobInfoInput)
    data!: Array<CostQuarterlyCreateManyJobInfoInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
