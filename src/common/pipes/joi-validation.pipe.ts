import {
  PipeTransform,
  Injectable,
  ArgumentMetadata,
  BadRequestException,
  Logger,
} from '@nestjs/common'
import { ObjectSchema } from 'joi'

@Injectable()
export class JoiValidationPipe implements PipeTransform {
  constructor(private schema: ObjectSchema) {}
  private logger = new Logger(JoiValidationPipe.name)

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  transform(value: any, metadata: ArgumentMetadata) {
    const { error } = this.schema.validate(value)
    if (error) {
      this.logger.error(error)
      const errorMessages =
        error?.details.map((d) => d.message).join() || 'Validation failed'
      throw new BadRequestException(errorMessages)
    }
    return value
  }
}
