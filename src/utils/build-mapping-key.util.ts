class BuildMappingKeyUtil {
  static buildMappingKeyWith2Value(
    firstValue: string,
    secondValue: string,
  ): string {
    return firstValue + '-_-' + secondValue
  }
}

export default BuildMappingKeyUtil
