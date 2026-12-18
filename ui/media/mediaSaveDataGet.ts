/** True when the browser asks for reduced data usage. */
export function mediaSaveDataGet(): boolean {
  if (typeof navigator === "undefined") return false
  return (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true
}
