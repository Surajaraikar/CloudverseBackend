import { StringUtils } from '@utils'

const _ = require('deepdash')(require('lodash'))

export enum LOG_STATE {
  START = '[START]',
  END = '[END]',
  RESPONSE_DATA = '[RESPONSE_DATA]',
}

export const LOGGER_LEVEL = {
  emerg: 80,
  alert: 70,
  crit: 60,
  error: 50,
  warn: 40,
  info: 30,
  notice: 20,
  debug: 10,
}

export const REDACTED_DATA = [
  'req.headers.authorization',
  'req.headers.Authorization',
  'req.headers.cookie',
  'req.headers["x-external-access-token"]',
  'hostname',
  'err.response.config.headers.Authorization',
  'err.response.config.headers.authorization',
  'err.response.config.headers.cookie',
  'err.response.config.headers["x-external-access-token"]',
]

const SENSITIVE_KEY = [
  'authorization',
  'x-external-access-token',
  'hostname',
  'cookie',
  'credential',
  'credentials',
  'accesskeyid',
  'accesskeysecret',
  'projectid',
  'billingaccountid',
  'datasetname',
  'billingprojectid',
  'token',
  'password',
  'accesstoken',
  'secretaccesskey',
  'tenantid',
  'subscriptionid',
  'clientid',
  'clientsecret',
  'secretid',
  'secretkey',
]

function remakeSensitiveData(obj) {
  const keys = Object.keys(obj)
  keys.forEach((key) => {
    if (obj[key]) {
      if (SENSITIVE_KEY.indexOf((key + '').toLowerCase()) > -1) {
        obj[key] = 'xxx'
      }
    }
  })

  return obj
}

export function redactedSensitiveData(obj) {
  const result = _.cloneDeep(obj)
  if (typeof result === 'object') {
    _.eachDeep(result, (child, i, parent, ctx) => {
      if (child && typeof child === 'object') {
        remakeSensitiveData(child)
      }
    })
  }
  return result
}

namespace LoggerPinoUtils {
  export function serializers() {
    return {
      req(req) {
        if (!_.isEmpty(req?.raw?.body)) {
          req.body_data = _.cloneDeep(req.raw.body)
          if (req.body_data?.variables) {
            req.body_data.variables = redactedSensitiveData(
              req.body_data.variables,
            )
          }
        }
        return req
      },
      msg(msg) {
        if (typeof msg === 'object') {
          return redactedSensitiveData(msg)
        } else if (msg && StringUtils.isJson(msg)) {
          const data = JSON.parse(msg)
          if (typeof data === 'object') {
            return redactedSensitiveData(data)
          }
        }
        return msg
      },
      payload(payload) {
        if (typeof payload === 'object') {
          return redactedSensitiveData(payload)
        }
        return payload
      },
    }
  }
}

export default LoggerPinoUtils
