export function cx(...names: (string | undefined | false)[]): string {
  return names.filter(Boolean).join(' ')
}
