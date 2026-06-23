import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostQuarterlyUpdateManyMutationInput } from './cost-quarterly-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CostQuarterlyWhereInput } from './cost-quarterly-where.input';

@ArgsType()
export class UpdateManyCostQuarterlyArgs {

    @Field(() => CostQuarterlyUpdateManyMutationInput, {nullable:false})
    @Type(() => CostQuarterlyUpdateManyMutationInput)
    data!: CostQuarterlyUpdateManyMutationInput;

    @Field(() => CostQuarterlyWhereInput, {nullable:true})
    @Type(() => CostQuarterlyWhereInput)
    where?: CostQuarterlyWhereInput;
}
