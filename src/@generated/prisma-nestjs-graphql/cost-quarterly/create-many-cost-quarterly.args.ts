import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostQuarterlyCreateManyInput } from './cost-quarterly-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCostQuarterlyArgs {

    @Field(() => [CostQuarterlyCreateManyInput], {nullable:false})
    @Type(() => CostQuarterlyCreateManyInput)
    data!: Array<CostQuarterlyCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
