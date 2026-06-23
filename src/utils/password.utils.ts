import * as bcrypt from 'bcrypt'

namespace Password {
  export const hashPassword = async (password: string): Promise<string> => {
    const salt = await bcrypt.genSalt()
    return bcrypt.hash(password, salt)
  }

  export const comparePassword = async (password: string, hash: string) => {
    return bcrypt.compare(password, hash)
  }
}

export default Password
