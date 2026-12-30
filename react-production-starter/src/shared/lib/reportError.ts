/** Single hook for error reporting. Send errors to your monitoring service here. */
export function reportError(error: unknown, context?: unknown) {
  console.error(error, context)
}
