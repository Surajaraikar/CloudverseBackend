import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostQuarterlyCreateInput } from './cost-quarterly-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneCostQuarterlyArgs {

    @Field(() => CostQuarterlyCreateInput, {nullable:false})
    @Type(() => CostQuarterlyCreateInput)
    @ValidateNested()
    data!: CostQuarterlyCreateInput;
}
