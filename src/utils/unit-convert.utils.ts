import { Unit } from '@common/enums/metric-unit.enum'
import convert from 'convert-units'

// Typings
export type TDigitalUnit = 'B' | 'KB' | 'MB' | 'GB' | 'TB' // ? Supported by lib conver-units
type TDigitalUnitConvert = (
  value: number,
  { from, to }: { from: TDigitalUnit; to: TDigitalUnit },
) => number
namespace UnitConvertUtils {
  // Methods
  export const digitalUnitConvert: TDigitalUnitConvert = (
    value,
    { from, to },
  ) => {
    return convert(value).from(from).to(to)
  }

  export const transformUnitDisplay = (unit: string) => {
    switch (unit) {
      case Unit.byte:
        return 'Bytes'
      case Unit.byteSecond:
        return 'B/s'
      case Unit.kb:
        return 'KB'
      case Unit.kbSecond:
        return 'KB/s'
      case Unit.mb:
        return 'MB'
      case Unit.mbSecond:
        return 'MB/s'
      case Unit.gb:
        return 'GB'
      case Unit.gbSecond:
        return 'GB/s'
      case Unit.day:
        return 'days'
      case Unit.percent:
        return '%'
      case Unit.count:
        return 'counts'
      case Unit.operation:
        return 'operations'
      default:
        return unit
    }
  }
}

export default UnitConvertUtils
