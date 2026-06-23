import { Unit } from '@common/enums/metric-unit.enum'
import {
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator'
import { ThresholdSettingTenantComponentDto } from '../dto/threshold-setting-tenant-component.dto'

@ValidatorConstraint({ name: 'customText', async: false })
export class validateValueBasedOnUnit implements ValidatorConstraintInterface {
  validate(value: number, args: ValidationArguments) {
    if (value < 0) {
      return false
    }

    const { unit } = args.object as ThresholdSettingTenantComponentDto

    switch (unit) {
      case Unit.percent:
        return value <= 100
      case Unit.day:
        return Number.isInteger(value)
      default:
        return true
    }
  }

  defaultMessage() {
    return 'Value ($value) is not valid!'
  }
}
