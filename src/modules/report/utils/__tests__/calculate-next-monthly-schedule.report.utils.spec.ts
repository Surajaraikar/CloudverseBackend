import { ReportUtils } from '../report.utils'

// #region test suites for - The First <weekday> of November 2023
describe('test next monthly schedule - First weekday of next month', () => {
  it('next schedule should be November 5th (first Sunday)', () => {
    // First Sunday of every month
    const order = 1
    const weekdays = 0
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [5],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 6th (first Monday)', () => {
    const order = 1
    const weekdays = 1
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [6],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 7th (first Tuesday)', () => {
    const order = 1
    const weekdays = 2
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [7],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 1st (first Wednesday)', () => {
    const order = 1
    const weekdays = 3
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [1],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 2nd (first Thursday)', () => {
    const order = 1
    const weekdays = 4
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [2],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 3rd (first Friday)', () => {
    const order = 1
    const weekdays = 5
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [3],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 4th (first Saturday)', () => {
    const order = 1
    const weekdays = 6
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [4],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })
})
// #endregion

// #region test suites for - The Second <weekday> of November 2023
describe('test next monthly schedule - Second weekday of next month', () => {
  it('next schedule should be November 12th (second Sunday)', () => {
    // second Sunday of every month
    const order = 2
    const weekdays = 0
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [12],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 13th (second Monday)', () => {
    const order = 2
    const weekdays = 1
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [13],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 14th (second Tuesday)', () => {
    const order = 2
    const weekdays = 2
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [14],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 8th (second Wednesday)', () => {
    const order = 2
    const weekdays = 3
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [8],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 9th (second Thursday)', () => {
    const order = 2
    const weekdays = 4
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [9],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 10th (second Friday)', () => {
    const order = 2
    const weekdays = 5
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [10],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 11th (second Saturday)', () => {
    const order = 2
    const weekdays = 6
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [11],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })
})
// #endregion

// #region test suites for - The Third <weekday> of November 2023
describe('test next monthly schedule - Third weekday of next month', () => {
  it('next schedule should be November 19th (third Sunday)', () => {
    // third Sunday of every month
    const order = 3
    const weekdays = 0
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [19],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 20th (third Monday)', () => {
    const order = 3
    const weekdays = 1
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [20],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 21st (third Tuesday)', () => {
    const order = 3
    const weekdays = 2
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [21],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 15th (third Wednesday)', () => {
    const order = 3
    const weekdays = 3
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [15],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 16th (third Thursday)', () => {
    const order = 3
    const weekdays = 4
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [16],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 17th (third Friday)', () => {
    const order = 3
    const weekdays = 5
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [17],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 18th (third Saturday)', () => {
    const order = 3
    const weekdays = 6
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [18],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })
})
// #endregion

// #region test suites for - The Fourth <weekday> of November 2023
describe('test next monthly schedule - Fourth weekday of next month', () => {
  it('next schedule should be November 26th (fourth Sunday)', () => {
    // fourth Sunday of every month
    const order = 4
    const weekdays = 0
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [26],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 27th (fourth Monday)', () => {
    const order = 4
    const weekdays = 1
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [27],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 28th (fourth Tuesday)', () => {
    const order = 4
    const weekdays = 2
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [28],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 22nd (fourth Wednesday)', () => {
    const order = 4
    const weekdays = 3
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [22],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 23rd (fourth Thursday)', () => {
    const order = 4
    const weekdays = 4
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [23],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 24th (fourth Friday)', () => {
    const order = 4
    const weekdays = 5
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [24],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 25th (fourth Saturday)', () => {
    const order = 4
    const weekdays = 6
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [25],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })
})
// #endregion

// #region test suites for - The Last <weekday> of November 2023
describe('test next monthly schedule - Last weekday of next month', () => {
  it('next schedule should be November 26th (last Sunday)', () => {
    const order = -1
    const weekdays = 0
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [26],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 27th (last Monday)', () => {
    const order = -1
    const weekdays = 1
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [27],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 28th (last Tuesday)', () => {
    const order = -1
    const weekdays = 2
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [28],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 29th (last Wednesday)', () => {
    const order = -1
    const weekdays = 3
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [29],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 30th (last Thursday)', () => {
    const order = -1
    const weekdays = 4
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [30],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 24th (last Friday)', () => {
    const order = -1
    const weekdays = 5
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [24],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })

  it('next schedule should be November 25th (last Saturday)', () => {
    const order = -1
    const weekdays = 6
    expect(
      ReportUtils.calculateNextMonthlySchedule({ order, weekdays }),
    ).toEqual({
      days: [25],
      months: [11],
      hours: [0],
      minutes: [0],
    })
  })
})
// #endregion
