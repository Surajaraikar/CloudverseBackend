import { validate } from 'class-validator'
import { plainToClass } from 'class-transformer'
import { ReportFrequencyEnum } from '@common/enums/report-frequency.enum'
import {
  ReportFrequencyTimingInput,
  ReportDefinitionFrequencyInput,
} from '../entities/report-definition-frequency.inputs'

export const validateFrequencyTimingInput = async (
  frequency: ReportDefinitionFrequencyInput,
): Promise<ReportFrequencyTimingInput> => {
  let { timing: freqTm } = frequency
  const { value: freqVal } = frequency
  // ? Validate & sanitize frequency timing by value
  switch (freqVal) {
    case ReportFrequencyEnum.DAILY:
      // remove timing
      freqTm = {}
      break
    case ReportFrequencyEnum.WEEKLY:
      // validate timing.days
      if (!freqTm.weekdays && freqTm.weekdays !== 0) {
        throw new Error('Weekly report frequency requires weekdays to be set')
      }
      freqTm = { weekdays: freqTm.weekdays }
      break
    case ReportFrequencyEnum.MONTHLY:
      if (freqTm.order) {
        // Case 1: "On the first/.../last Monday/.../Sunday"
        if (!freqTm.weekdays && freqTm.weekdays !== 0) {
          throw new Error(
            'Monthly report frequency requires weekdays to be set',
          )
        }
        freqTm = { order: freqTm.order, weekdays: freqTm.weekdays }
      } else {
        // Case 2: "On the date <number> of every month"
        if (!freqTm.days && freqTm.days !== 0) {
          throw new Error('Monthly report frequency requires days to be set')
        }
        freqTm = { days: freqTm.days }
      }
      break

    default:
      throw new Error('Invalid report frequency value')
  }
  // Validate timing data fields' correctness
  const validationErrors = await validate(
    plainToClass(ReportFrequencyTimingInput, freqTm),
  )
  if (validationErrors.length) {
    throw new Error(`Invalid report frequency timing`)
  }
  return freqTm
}
