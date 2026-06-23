import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostQuarterlyWhereInput } from './cost-quarterly-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCostQuarterlyArgs {

    @Field(() => CostQuarterlyWhereInput, {nullable:true})
    @Type(() => CostQuarterlyWhereInput)
    where?: CostQuarterlyWhereInput;
}
