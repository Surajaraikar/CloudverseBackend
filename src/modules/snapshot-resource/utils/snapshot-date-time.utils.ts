import moment from 'moment'

export class SnapshotDateTimeUtils {
  static get snapshotDate(): Date {
    return moment.utc().endOf('date').toDate()
  }
}
