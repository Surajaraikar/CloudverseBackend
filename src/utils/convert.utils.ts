namespace Convert {
  /**
   *
   * @param object
   * @returns a string as a query parameter
   */
  export const ObjectToQueryParams = (object): string => {
    let result = ''
    for (const key in object) {
      if (
        Object.prototype.hasOwnProperty.call(object, key) &&
        object[key] !== undefined &&
        object !== null
      ) {
        const element = `${key}=${object[key]}&`
        result = result.concat(element)
      }
    }
    return result
  }

  /**
   *
   * @param url is a valid endpoint
   * @param object
   * @returns a string that is a uri
   */
  export const BuildUriWithObject = (url, object): string => {
    return url && object ? `${url}?${ObjectToQueryParams(object)}` : url
  }

  export const pascalToCamelDataObject = (object): any => {
    let result = {}
    for (const p in object) {
      const fieldName = p.charAt(0).toLowerCase() + p.slice(1)
      result = { ...result, [fieldName]: object[p] }
    }
    return result
  }

  // CPU: Divide the metric value by 1000 to convert it from milivalue to CPU units.
  // For example, to convert a CPU metric value of 500m (500 milicpu) to CPU units,
  // you would divide it by 1000, which gives you 0.5 CPU.
  export function convertMiniValueToCpu(value: bigint | number): number {
    return Number(value) / 1000
  }

  // RAM: Divide the metric value by 1024^4 to convert it from milivalue to gigabyte (Gi).
  // For example, to convert a RAM metric value of 500000000 (500 MB) to Gi,
  // you would divide it by 1024^4, which gives you 0.465 Gi.
  export function convertMiniValueToGigaByte(value: bigint | number): number {
    return Number(value) / Math.pow(1024, 4)
  }
}

export default Convert
