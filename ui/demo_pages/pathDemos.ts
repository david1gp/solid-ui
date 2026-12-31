export const pathDemos = "/demos"

let pathDemosRegistered: string | undefined

export function pathDemosSet(path: string): void {
  pathDemosRegistered = path
}

export function pathDemosGet(): string {
  return pathDemosRegistered ?? pathDemos
}
