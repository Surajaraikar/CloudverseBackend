export class WebhookControllerUtils {
  static race(fn: () => Promise<any>, timeout: number = 5000): Promise<any> {
    return Promise.race([
      new Promise((resolve) => {
        setTimeout(() => {
          resolve({ message: 'Still processing....' })
        }, timeout)
      }),
      fn(),
    ])
  }
}
