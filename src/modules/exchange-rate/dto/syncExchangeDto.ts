import {
  IsDate,
  IsOptional,
  Validate,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
} from 'class-validator'
import { Type } from 'class-transformer'

@ValidatorConstraint({ name: 'StartEndRange', async: false })
class StartEndRangeConstraint implements ValidatorConstraintInterface {
  validate(_: any, args: ValidationArguments) {
    const { start, end } = args.object as any
    if (!start || !end) return true // Bỏ qua nếu thiếu 1 trong 2

    const startTime = new Date(start).getTime()
    const endTime = new Date(end).getTime()

    const diffInMs = endTime - startTime
    const maxDiffInMs = 5 * 24 * 60 * 60 * 1000 // 5 ngày

    return startTime <= endTime && diffInMs <= maxDiffInMs
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  defaultMessage(_: ValidationArguments) {
    return 'Start date must be before end date, and the range must be no more than 5 days.'
  }
}

export class SyncExchangeDto {
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  start?: Date

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  end?: Date

  // Dùng field ảo để validate 2 field
  @Validate(StartEndRangeConstraint)
  _startEndRangeCheck?: any
}
