import { Injectable } from '@nestjs/common'
import { plainToClass } from 'class-transformer'
import { validate } from 'class-validator'
import { CreateThresholdSettingTenantInput } from '../dto/create-threshold-setting-tenant.input'
import { ThresholdSettingTenantComponentDto } from '../dto/threshold-setting-tenant-component.dto'

@Injectable()
export class ThresholdSettingTenantComponentValidation {
  async validate(input: CreateThresholdSettingTenantInput): Promise<void> {
    for (const component of input.components) {
      const transformedInput = plainToClass(
        ThresholdSettingTenantComponentDto,
        component,
      )

      const inputValidationErrs = await validate(transformedInput, {
        skipMissingProperties: true,
      })

      if (inputValidationErrs.length > 0) {
        throw TypeError('Validation failed for schema: input.components')
      }
    }
  }
}
