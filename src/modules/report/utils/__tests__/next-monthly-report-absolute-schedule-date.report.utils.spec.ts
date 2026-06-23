import moment from 'moment'
import { ReportUtils } from '../report.utils'

describe('next monthly absolute schedule', () => {
  it('should be Jan 28th, Jan 29th, Jan 30th, Jan 31st 2023', () => {
    const daysArr = [28, 29, 30, 31]
    daysArr.forEach((days) => {
      const rpDate = moment.utc('2023-01-01T00:00:00.000Z')
      const nextSchedule = ReportUtils.nextMonthlyReportAbsoluteScheduleDate(
        days,
        rpDate,
      )
      expect(nextSchedule.format('MM DD')).toBe(`01 ${days}`)
    })
  })

  // TODO: To be update
})
