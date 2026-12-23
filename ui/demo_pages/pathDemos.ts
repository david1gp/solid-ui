/** Default base path of the demo pages. */
export const pathDemos = "/demos"

let pathDemosRegistered: string | undefined

/** Registers the demo base path of this app, e.g. `/app/demos`. Call once at startup, before demo routes are created. */
export function pathDemosSet(path: string): void {
  pathDemosRegistered = path
}

/** The demo base path: the one registered with `pathDemosSet`, else `pathDemos`. */
export function pathDemosGet(): string {
  return pathDemosRegistered ?? pathDemos
}
