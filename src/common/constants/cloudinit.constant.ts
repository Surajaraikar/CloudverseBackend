import * as fs from 'fs'

export const CloudInit = fs.readFileSync('./cloudinit.yaml').toString()

export const UrlInfluxDB = process.env.URL_INFLUX_DB

export const DOApiUri = process.env.DO_API_URI
