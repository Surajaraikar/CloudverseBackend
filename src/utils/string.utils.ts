import { v4 as uuid } from 'uuid'

namespace StringUtils {
  /**
   *
   * @param accessToken Access Token
   * @param num Number of hidden characters
   * @param mask mask character, ex: * - _ + #
   * @returns Hidden String
   */
  export const hiddenAccessToken = (
    accessToken: string,
    num = 24,
    mask = '*',
  ): string => {
    if (!accessToken) return 'The access token format is incorrect!'
    const bearer = accessToken.split(' ')[0]
    const str = accessToken.split(' ')[1]
    const hiddenStr = mask.repeat(num)
    return `${bearer} ${str?.slice(0, 4)}${hiddenStr}${str?.slice(-4)}`
  }

  export const capitalize = (str: string): string => {
    return (str && str[0].toUpperCase() + str.slice(1).toLowerCase()) || ``
  }

  export const getIpAddressFromText = (planText: string): string => {
    const regex =
      /\b(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\b/g

    const ips = planText.match(regex)
    return (ips && ips[0]) || ''
  }

  export const getResourceGroupNameById = (str: string): string => {
    const substring = str.substring(
      str.indexOf('resourceGroups/') + 1,
      str.lastIndexOf('/providers'),
    )
    return substring?.split('/')[1] || ''
  }

  export const makeUuid = (): string => {
    return uuid()
  }

  export const isJson = (str: any): boolean => {
    try {
      JSON.parse(str)
    } catch (e) {
      return false
    }
    return true
  }

  export const replaceString = (str: string, replacements): string => {
    for (const key in replacements) {
      str = str.replace(new RegExp(key, 'g'), replacements[key])
    }
    return str
  }

  export const generateRandomString = (length: number): string => {
    let result = ''
    const characters =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    const charactersLength = characters.length
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength))
    }
    return result
  }

  export function convertEnumValueToLabel(enumValue: string): string {
    return enumValue
      .split('_')
      .map((word) => word[0].toUpperCase() + word.slice(1).toLowerCase())
      .join(' ')
  }

  export const convertCamelToSnakeCase = (value: string) =>
    value.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`)

  export const buildUsageHourMappingKey = (timePeriod, cloudIdKey): string => {
    return `${timePeriod.Start}/${timePeriod.End}#${cloudIdKey}`
  }

  export const camelCaseToWords = (s: string) => {
    const result = s.replace(/([A-Z])/g, ' $1')
    return result.charAt(0).toUpperCase() + result.slice(1)
  }

  // Convert SNACK_CASE to First Letter Capitalized
  export const convertSnakeToCapitalized = (value: string) =>
    value
      .split('_')
      .map((word) => word[0].toUpperCase() + word.slice(1).toLowerCase())
      .join(' ')

  export const convertSnakeCaseToHumanReadable = (value: string) => {
    // Split the input string by underscores
    const words = value.split('_')

    // Convert each word to lowercase
    const lowerCaseWords = words.map((word) => word.toLowerCase())

    // Join the words with spaces
    const humanReadable = lowerCaseWords.join(' ')

    // Capitalize the first letter of the resulting string
    return humanReadable.charAt(0).toUpperCase() + humanReadable.slice(1)
  }

  export const convertLowerCaseStringToCapitalized = (value: string) =>
    value
      .replace(/\s+/g, ' ')
      .trim()
      .split(' ')
      .map((word) => word[0].toUpperCase() + word.slice(1))
      .join(' ')
}

export default StringUtils
