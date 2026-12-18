/** The scrubbed film runs only with a fine pointer, motion allowed and no data saver; touch keeps the fallback. */
export function scrubVideoEnabledGet(input: {
  readonly finePointer: boolean
  readonly motionOk: boolean
  readonly saveData: boolean
}): boolean {
  return input.finePointer && input.motionOk && !input.saveData
}
