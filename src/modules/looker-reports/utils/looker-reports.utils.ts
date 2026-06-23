import { IRenderTask, Looker40SDK as LookerSDK } from '@looker/sdk'
import moment from 'moment'
import { LookerReportFrequencyInput } from '../dto/looker-report-frequency.input'
import { LookerReportFrequency } from '../enums/looker-reports.enums'

/**
 * Wait specified milliseconds
 * @param {number} ms time in milliseconds
 * @returns {Promise<unknown>} promise timeout
 */
export const sleep = async (ms: number) => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

/**
 * Progress ticker callback type
 */
export type ProgressTicker = (
  elapsed: number,
  message: string | IRenderTask,
) => void

/**
 * Default render progress tick reporter
 * @param {number} elapsed Number of seconds elapsed for render task
 * @param {string | IRenderTask} message Message to output or render task poll (if failed)
 */
const defaultProgress = (elapsed: number, message: string | IRenderTask) => {
  if (typeof message === 'string') {
    if (elapsed >= 0) {
      console.log(`${elapsed} seconds elapsed ${message}`)
    } else {
      console.log(message)
    }
  } else {
    // expected to be a poll if we got here
    const poll = message as IRenderTask
    if (poll.status === 'failure') {
      console.error('Render failed. Details:')
      console.error({ poll })
      const err = new Error()
      err.message = `${poll.status}: ${poll.status_detail} for ${poll.result_format} render by User ID ${poll.user_id}`
      throw err
    }
  }
}

/**
 * General-purpose "wait for render task to complete" function
 * @param {LookerSDK} sdk LookerSDK object
 * @param {string} taskId render task id
 * @param {ProgressTicker} progressTick callback for progress ticks
 * @param {number} pause number of seconds to wait before checking progress. Defaults to 0.5
 * @returns {Promise<string>} Results of render task. Can be a binary string
 */
export const waitForRender = async (
  sdk: LookerSDK,
  taskId: string,
  progressTick: ProgressTicker = defaultProgress,
  pause = 0.5,
) => {
  // poll the render task until it completes
  let elapsed = 0.0
  const delay = pause * 1000 // convert seconds to milliseconds
  const isRendering = true

  while (isRendering) {
    const poll = await sdk.ok(sdk.render_task(taskId))
    if (poll.status === 'failure') {
      progressTick(-1, poll)
      return
    }
    if (poll.status === 'success') {
      break
    }
    await sleep(delay)
    progressTick((elapsed += pause), '')
  }
  return await sdk.ok(sdk.render_task_results(taskId))
}

export const convertFrequencyToCrontab = (
  frequency: LookerReportFrequencyInput,
) => {
  switch (frequency.value) {
    case LookerReportFrequency.DAILY:
      return '0 0 * * *'
    case LookerReportFrequency.WEEKLY:
      if (frequency.timing && frequency.timing.weekdays) {
        return `0 0 * * ${frequency.timing.weekdays}`
      }
      break
    case LookerReportFrequency.MONTHLY:
      if (frequency.timing && frequency.timing.days) {
        return `0 0 ${frequency.timing.days} * *`
      }
      break
    default:
      return null
  }
}

export const streamToBuffer = async (
  stream: NodeJS.ReadableStream,
): Promise<Buffer> => {
  return new Promise<Buffer>((resolve, reject) => {
    const chunks: Buffer[] = []
    stream.on('data', (chunk: Buffer) => {
      chunks.push(chunk)
    })
    stream.on('end', () => {
      resolve(Buffer.concat(chunks))
    })
    stream.on('error', (error: Error) => {
      reject(error)
    })
  })
}

export const convertStringToCSV = (str: string) => {
  // Split the string by newline character to get rows
  const rows = str.split('\n')

  // Split the first row to get column headers
  const headers = rows[0].split(',')

  // Create an array to hold CSV data
  const csvData = []

  // Iterate over rows starting from the second row
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i].split(',')
    const rowData = {}

    // Iterate over columns and create an object with header keys and row values
    for (let j = 0; j < headers.length; j++) {
      rowData[headers[j]] = row[j]
    }

    // Push the row data to the CSV data array
    csvData.push(rowData)
  }

  return csvData.map((row) => Object.values(row).join(',')).join('\n')
}

export const formatDateRange = (startDate: Date, endDate: Date) => {
  const formattedStartDate = moment(startDate).format('YYYY-MM-DD')
  const formattedEndDate = moment(endDate).format('YYYY-MM-DD')
  return `${formattedStartDate} to ${formattedEndDate}`
}
