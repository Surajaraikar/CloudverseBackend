import * as Papa from 'papaparse'
import AwsS3Utils from '@modules/report/utils/aws-s3.utils'
import { Injectable } from '@nestjs/common'
import {
  ExportCsvParams,
  ExportCsvHeader,
  ExportCsvResponse,
} from './type/export.type'

@Injectable()
export class ExportService {
  async exportCsv(params: ExportCsvParams): Promise<ExportCsvResponse> {
    const { headers, data, fileName } = params
    // 1. Generate CSV
    const csvFileBuffer = await this.generateCsvFileBuffer(headers, data)
    // 2. Upload file to S3
    const { url } = await AwsS3Utils.uploadThenGetSignedUrl(
      csvFileBuffer,
      'text/csv',
      fileName,
    )

    return {
      url,
    }
  }

  async generateCsvFileBuffer(
    headers: ExportCsvHeader,
    data: any[],
  ): Promise<Buffer> {
    const csvContent: string[][] = [Object.values(headers)]
    data.forEach((row) => {
      csvContent.push(Object.values(row))
    })

    const csv = Papa.unparse(csvContent)
    return Buffer.from(csv)
  }
}
