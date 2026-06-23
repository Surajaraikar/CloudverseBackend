namespace NumberUtils {
  // Set precision without trailing zeros
  export const setPrecision = (value: number, precision = 2) => {
    return Number.parseFloat(value.toFixed(precision))
  }

  export const setPrecisionWithoutRounding = (value: number, precision = 2) => {
    const valueParts = value.toString().split('.')

    if (valueParts.length < 2 || valueParts[1].length <= precision) {
      return value
    }

    return parseFloat(`${valueParts[0]}.${valueParts[1].slice(0, precision)}`)
  }

  export const randomNumber = (min: number, max: number) => {
    return Math.floor(Math.random() * (max - min + 1) + min)
  }

  export const parseInt = (value: string | number) => {
    if (typeof value === 'number') {
      return value
    }

    const parsedValue = Number.parseInt(value, 10)

    if (Number.isNaN(parsedValue) || parsedValue < 0) {
      return null
    } else {
      return parsedValue
    }
  }
}

export default NumberUtils
