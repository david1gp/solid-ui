export function scrubVideoEnabledGet(input: {
  readonly finePointer: boolean
  readonly motionOk: boolean
  readonly saveData: boolean
}): boolean {
  return input.finePointer && input.motionOk && !input.saveData
}
