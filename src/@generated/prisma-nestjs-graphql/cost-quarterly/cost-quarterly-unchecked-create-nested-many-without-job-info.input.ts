import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostQuarterlyCreateWithoutJobInfoInput } from './cost-quarterly-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostQuarterlyCreateOrConnectWithoutJobInfoInput } from './cost-quarterly-create-or-connect-without-job-info.input';
import { CostQuarterlyCreateManyJobInfoInputEnvelope } from './cost-quarterly-create-many-job-info-input-envelope.input';
import { CostQuarterlyWhereUniqueInput } from './cost-quarterly-where-unique.input';

@InputType()
export class CostQuarterlyUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [CostQuarterlyCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostQuarterlyCreateWithoutJobInfoInput)
    create?: Array<CostQuarterlyCreateWithoutJobInfoInput>;

    @Field(() => [CostQuarterlyCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostQuarterlyCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostQuarterlyCreateOrConnectWithoutJobInfoInput>;

    @Field(() => CostQuarterlyCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostQuarterlyCreateManyJobInfoInputEnvelope)
    createMany?: CostQuarterlyCreateManyJobInfoInputEnvelope;

    @Field(() => [CostQuarterlyWhereUniqueInput], {nullable:true})
    @Type(() => CostQuarterlyWhereUniqueInput)
    connect?: Array<CostQuarterlyWhereUniqueInput>;
}
