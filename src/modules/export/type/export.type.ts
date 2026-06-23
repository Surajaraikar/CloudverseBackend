export type ExportCsvHeader = {
  [key: string]: string
}

export type ExportCsvParams = {
  headers: ExportCsvHeader
  data: any[]
  fileName: string
}

export type ExportCsvResponse = {
  url: string
}
