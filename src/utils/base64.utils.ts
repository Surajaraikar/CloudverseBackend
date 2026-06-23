class Base64Utils {
  static async encode(data: string) {
    return Buffer.from(data).toString('base64')
  }

  static async decode(data: string) {
    return Buffer.from(data, 'base64').toString()
  }
}

export default Base64Utils
