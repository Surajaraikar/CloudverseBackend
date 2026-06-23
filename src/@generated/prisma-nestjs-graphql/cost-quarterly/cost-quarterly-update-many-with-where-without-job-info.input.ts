import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostQuarterlyScalarWhereInput } from './cost-quarterly-scalar-where.input';
import { Type } from 'class-transformer';
import { CostQuarterlyUpdateManyMutationInput } from './cost-quarterly-update-many-mutation.input';

@InputType()
export class CostQuarterlyUpdateManyWithWhereWithoutJobInfoInput {

    @Field(() => CostQuarterlyScalarWhereInput, {nullable:false})
    @Type(() => CostQuarterlyScalarWhereInput)
    where!: CostQuarterlyScalarWhereInput;

    @Field(() => CostQuarterlyUpdateManyMutationInput, {nullable:false})
    @Type(() => CostQuarterlyUpdateManyMutationInput)
    data!: CostQuarterlyUpdateManyMutationInput;
}
