namespace ArrayUtils {
  export const isEmpty = (arr: Array<any>): boolean => {
    return Array.isArray(arr) && arr.length === 0
  }

  export function chunkArray<T>(array: T[], chunkSize: number): T[][] {
    const results: T[][] = []
    for (let i = 0; i < array.length; i += chunkSize) {
      results.push(array.slice(i, i + chunkSize))
    }
    return results
  }
}

export default ArrayUtils
