declare module 'graphql-upload' {
  import { GraphQLScalarType } from 'graphql'
  import { RequestHandler } from 'express'

  export interface FileUpload {
    filename: string
    mimetype: string
    encoding: string
    createReadStream: () => NodeJS.ReadableStream
  }

  export const GraphQLUpload: GraphQLScalarType
  export function graphqlUploadExpress(options?: {
    maxFileSize?: number
    maxFiles?: number
  }): RequestHandler
}
