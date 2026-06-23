import { HttpService } from '@nestjs/axios'
import { HttpException, HttpStatus } from '@nestjs/common'
import { AxiosResponse } from 'axios'
import { catchError, lastValueFrom, map, Observable } from 'rxjs'
import StringUtils from './string.utils'

export interface HttpRequestHeaders {
  [key: string]: string
}

export interface IRequestID {
  'x-transaction-id'?: string
  'x-request-id'?: string
  'x-sub-request-id'?: string
}
namespace HttpUtils {
  export const httpService = new HttpService()

  export const getJson = async (
    url: string,
    params: any,
    headers: any,
  ): Promise<any> => {
    const resp = httpService.get(url, {
      headers,
      params,
    })
    return HttpUtils.makeHttpRequest(resp as Observable<AxiosResponse>)
  }

  export const postJson = async (
    url: string,
    data: any,
    headers: any,
  ): Promise<any> => {
    const resp = httpService.post(url, data, {
      headers,
    })
    return HttpUtils.makeHttpRequest(resp as Observable<AxiosResponse>)
  }

  export const patchJson = async (
    url: string,
    data: any,
    headers: any,
  ): Promise<any> => {
    const resp = httpService.patch(url, data, {
      headers,
    })
    return HttpUtils.makeHttpRequest(resp as Observable<AxiosResponse>)
  }

  export const deleteJson = async (
    url: string,
    params: any,
    headers: any,
  ): Promise<any> => {
    const resp = httpService.delete(url, {
      params,
      headers,
    })
    return HttpUtils.makeHttpRequest(resp as Observable<AxiosResponse>)
  }

  export const putJson = async (
    url: string,
    params: any,
    headers: any,
  ): Promise<any> => {
    const resp = httpService.put(url, params, headers)
    return HttpUtils.makeHttpRequest(resp as Observable<AxiosResponse>)
  }

  export const makeHttpRequest = async (resp: Observable<AxiosResponse>) => {
    return lastValueFrom(
      resp.pipe(
        map((resp) => resp.data),
        catchError((error) => {
          // WARNING: DO NOT LOG HERE
          const responseBody = error.response?.data || {}
          const message =
            responseBody.error ||
            responseBody.errorMessage ||
            error.message ||
            'Internal server error'

          const status =
            error.response?.status || HttpStatus.INTERNAL_SERVER_ERROR

          throw new HttpException(message, status, {
            cause: error,
          })
        }),
      ),
    )
  }

  export const buildUri = (serviceUrl: string, ...paths): string => {
    if (!paths || paths.length === 0) return `${serviceUrl}/`
    const encodePaths = paths.map((path) => encodeURIComponent(path))
    return `${serviceUrl}/${encodePaths.join('/')}`
  }

  export const getRequestId = (headers: IRequestID) => {
    if (headers['x-sub-request-id']) {
      return headers['x-sub-request-id']
    }

    if (headers['x-request-id']) {
      return headers['x-request-id']
    }

    if (headers['x-transaction-id']) {
      return headers['x-transaction-id']
    }

    return ''
  }

  export const remakeTxHeader = (headers: any) => {
    const txId = headers['x-transaction-id']
    const reqId = headers['x-request-id']
    const subReqId = headers['x-sub-request-id']
    const remakeHeader = {}
    if (txId) {
      remakeHeader['x-transaction-id'] = txId
      if (reqId) {
        if (subReqId) {
          remakeHeader['x-request-id'] = subReqId
          remakeHeader['x-sub-request-id'] = StringUtils.makeUuid()
        } else {
          remakeHeader['x-request-id'] = reqId
          remakeHeader['x-sub-request-id'] = StringUtils.makeUuid()
        }
      } else {
        remakeHeader['x-request-id'] = StringUtils.makeUuid()
      }
    }

    return remakeHeader
  }
}

export default HttpUtils
