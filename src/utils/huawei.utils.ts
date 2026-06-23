import * as crypto from 'crypto'
export namespace HuaweiUtils {
  export interface HuaweiRequest {
    method?: string
    host?: string
    uri?: string
    query?: any
    headers?: any
    body?: any
  }

  export class HuaweiSign {
    private Algorithm = 'SDK-HMAC-SHA256'
    private HeaderXDate = 'X-Sdk-Date'
    private HeaderAuthorization = 'Authorization'
    private HeaderContentSha256 = 'x-sdk-content-sha256'

    private readonly Key: string
    private readonly Secret: string
    private readonly request: HuaweiRequest

    constructor(key, secret) {
      this.Key = key
      this.Secret = secret
    }

    makeHttpRequest(method, url, headers?, body?): HuaweiRequest {
      const request: HuaweiRequest = {}

      if (method === undefined) {
        request.method = ''
      } else {
        request.method = method
      }
      if (url === undefined) {
        request.host = ''
        request.uri = ''
        request.query = {}
      } else {
        request.query = {}
        let host, path
        let i = url.indexOf('://')
        if (i !== -1) {
          url = url.substr(i + 3)
        }
        i = url.indexOf('?')
        if (i !== -1) {
          const query_str = url.substr(i + 1)
          url = url.substr(0, i)
          const spl = query_str.split('&')
          for (const i in spl) {
            const kv = spl[i]
            const index = kv.indexOf('=')
            let key, value
            if (index >= 0) {
              key = kv.substr(0, index)
              value = kv.substr(index + 1)
            } else {
              key = kv
              value = ''
            }
            if (key !== '') {
              key = decodeURIComponent(key)
              value = decodeURIComponent(value)
              if (request.query[key] === undefined) {
                request.query[key] = [value]
              } else {
                request.query[key].push(value)
              }
            }
          }
        }
        i = url.indexOf('/')
        if (i === -1) {
          host = url
          path = '/'
        } else {
          host = url.substr(0, i)
          path = url.substr(i)
        }
        request.host = host
        request.uri = decodeURI(path)
      }
      if (headers === undefined) {
        request.headers = {}
      } else {
        request.headers = headers
      }
      if (body === undefined) {
        request.body = ''
      } else {
        request.body = body
      }
      return request
    }

    private HexEncodeSHA256Hash(data: any) {
      return crypto.createHash('SHA256').update(data).digest().toString('hex')
    }

    private hmacsha256(key, data) {
      return crypto
        .createHmac('SHA256', key)
        .update(data)
        .digest()
        .toString('hex')
    }

    private twoChar(s) {
      if (s >= 10) {
        return '' + s
      } else {
        return '0' + s
      }
    }

    private getTime() {
      const date = new Date()
      return (
        '' +
        date.getUTCFullYear() +
        this.twoChar(date.getUTCMonth() + 1) +
        this.twoChar(date.getUTCDate()) +
        'T' +
        this.twoChar(date.getUTCHours()) +
        this.twoChar(date.getUTCMinutes()) +
        this.twoChar(date.getUTCSeconds()) +
        'Z'
      )
    }

    private findHeader(r, header) {
      for (const k in r.headers) {
        if (k.toLowerCase() === header.toLowerCase()) {
          return r.headers[k]
        }
      }
      return null
    }

    private CanonicalRequest(r: HuaweiRequest, signedHeaders) {
      let hexEncode = this.findHeader(r, this.HeaderContentSha256)
      if (hexEncode === null) {
        hexEncode = this.HexEncodeSHA256Hash(r.body)
      }
      return (
        r.method +
        '\n' +
        this.CanonicalURI(r) +
        '\n' +
        this.CanonicalQueryString(r) +
        '\n' +
        this.CanonicalHeaders(r, signedHeaders) +
        '\n' +
        signedHeaders.join(';') +
        '\n' +
        hexEncode
      )
    }

    private CanonicalURI(r: HuaweiRequest) {
      const pattens = r.uri.split('/')
      const uri = []
      for (const k in pattens) {
        const v = pattens[k]
        uri.push(encodeURI(v))
      }
      let urlPath = uri.join('/')
      if (urlPath[urlPath.length - 1] !== '/') {
        urlPath = urlPath + '/'
      }
      return urlPath
    }

    private CanonicalQueryString(r) {
      const keys = []
      for (const key in r.query) {
        keys.push(key)
      }
      keys.sort()
      const a = []
      for (const i in keys) {
        const key = encodeURIComponent(keys[i])
        const value = r.query[keys[i]]
        if (Array.isArray(value)) {
          value.sort()
          for (const iv in value) {
            a.push(key + '=' + encodeURIComponent(value[iv] as any))
          }
        } else {
          a.push(key + '=' + encodeURIComponent(value))
        }
      }
      return a.join('&')
    }

    private CanonicalHeaders(r, signedHeaders) {
      const headers = {}
      for (const key in r.headers) {
        headers[key.toLowerCase()] = r.headers[key]
      }
      const a = []
      for (const i in signedHeaders) {
        const value = headers[signedHeaders[i]]
        a.push(signedHeaders[i] + ':' + value.trim())
      }
      return a.join('\n') + '\n'
    }

    private SignedHeaders(r) {
      const a = []
      for (const key in r.headers) {
        a.push(key.toLowerCase())
      }
      a.sort()
      return a
    }

    private StringToSign(canonicalRequest, t) {
      const bytes = this.HexEncodeSHA256Hash(canonicalRequest)
      return this.Algorithm + '\n' + t + '\n' + bytes
    }

    private SignStringToSign(stringToSign, signingKey) {
      return this.hmacsha256(signingKey, stringToSign)
    }

    private AuthHeaderValue(signature, Key, signedHeaders) {
      return (
        this.Algorithm +
        ' Access=' +
        Key +
        ', SignedHeaders=' +
        signedHeaders.join(';') +
        ', Signature=' +
        signature
      )
    }

    makeAndSign(method, url, headers?, body?) {
      const r = this.makeHttpRequest(method, url, headers, body)
      return this.sign(r)
    }

    sign(r: HuaweiRequest) {
      let headerTime = this.findHeader(r, this.HeaderXDate)
      if (headerTime === null) {
        headerTime = this.getTime()
        r.headers[this.HeaderXDate] = headerTime
      }
      if (r.method !== 'PUT' && r.method !== 'PATCH' && r.method !== 'POST') {
        r.body = ''
      }
      let queryString = this.CanonicalQueryString(r)
      if (queryString !== '') {
        queryString = '?' + queryString
      }
      const options = {
        hostname: r.host,
        path: encodeURI(r.uri) + queryString,
        method: r.method,
        headers: r.headers,
      }
      if (this.findHeader(r, 'host') === null) {
        r.headers.host = r.host
      }
      const signedHeaders = this.SignedHeaders(r)
      const canonicalRequest = this.CanonicalRequest(r, signedHeaders)
      const stringToSign = this.StringToSign(canonicalRequest, headerTime)
      const signature = this.SignStringToSign(stringToSign, this.Secret)
      options.headers[this.HeaderAuthorization] = this.AuthHeaderValue(
        signature,
        this.Key,
        signedHeaders,
      )
      return options
    }
  }
}
