import { Component, type ReactNode } from 'react'

let supported: boolean | undefined

// 3D is an extra. Skip it where it would be missing, slow or costly.
export function canUse3D() {
  if (supported !== undefined) return supported
  const { connection, deviceMemory = 8 } = navigator as Navigator & {
    connection?: { saveData?: boolean }
    deviceMemory?: number
  }
  if (connection?.saveData || deviceMemory < 4) return (supported = false)
  try {
    // failIfMajorPerformanceCaveat rejects slow software rendering.
    const context = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true })
    supported = context !== null
    context?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    supported = false
  }
  return supported
}

// If the 3D code fails to load or crashes, show the fallback and keep the page working.
export class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
