import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostQuarterlyCreateWithoutJobInfoInput } from './cost-quarterly-create-without-job-info.input';
import { Type } from 'class-transformer';
import { CostQuarterlyCreateOrConnectWithoutJobInfoInput } from './cost-quarterly-create-or-connect-without-job-info.input';
import { CostQuarterlyUpsertWithWhereUniqueWithoutJobInfoInput } from './cost-quarterly-upsert-with-where-unique-without-job-info.input';
import { CostQuarterlyCreateManyJobInfoInputEnvelope } from './cost-quarterly-create-many-job-info-input-envelope.input';
import { CostQuarterlyWhereUniqueInput } from './cost-quarterly-where-unique.input';
import { CostQuarterlyUpdateWithWhereUniqueWithoutJobInfoInput } from './cost-quarterly-update-with-where-unique-without-job-info.input';
import { CostQuarterlyUpdateManyWithWhereWithoutJobInfoInput } from './cost-quarterly-update-many-with-where-without-job-info.input';
import { CostQuarterlyScalarWhereInput } from './cost-quarterly-scalar-where.input';

@InputType()
export class CostQuarterlyUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [CostQuarterlyCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => CostQuarterlyCreateWithoutJobInfoInput)
    create?: Array<CostQuarterlyCreateWithoutJobInfoInput>;

    @Field(() => [CostQuarterlyCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => CostQuarterlyCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<CostQuarterlyCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [CostQuarterlyUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostQuarterlyUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<CostQuarterlyUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => CostQuarterlyCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => CostQuarterlyCreateManyJobInfoInputEnvelope)
    createMany?: CostQuarterlyCreateManyJobInfoInputEnvelope;

    @Field(() => [CostQuarterlyWhereUniqueInput], {nullable:true})
    @Type(() => CostQuarterlyWhereUniqueInput)
    set?: Array<CostQuarterlyWhereUniqueInput>;

    @Field(() => [CostQuarterlyWhereUniqueInput], {nullable:true})
    @Type(() => CostQuarterlyWhereUniqueInput)
    disconnect?: Array<CostQuarterlyWhereUniqueInput>;

    @Field(() => [CostQuarterlyWhereUniqueInput], {nullable:true})
    @Type(() => CostQuarterlyWhereUniqueInput)
    delete?: Array<CostQuarterlyWhereUniqueInput>;

    @Field(() => [CostQuarterlyWhereUniqueInput], {nullable:true})
    @Type(() => CostQuarterlyWhereUniqueInput)
    connect?: Array<CostQuarterlyWhereUniqueInput>;

    @Field(() => [CostQuarterlyUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => CostQuarterlyUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<CostQuarterlyUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [CostQuarterlyUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => CostQuarterlyUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<CostQuarterlyUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [CostQuarterlyScalarWhereInput], {nullable:true})
    @Type(() => CostQuarterlyScalarWhereInput)
    deleteMany?: Array<CostQuarterlyScalarWhereInput>;
}
