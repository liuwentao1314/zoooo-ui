/** Single synchronous handshake with the UE host. No timers, global listeners or network. */
export interface HostSurface {
  GetSerial(): number
  ApplyHost(serial: number, heading: string, caption: string, accent: string): void
}

declare function require(module: 'puerts'): {
  argv: { getByName(name: 'surface'): HostSurface }
}

const surface = require('puerts').argv.getByName('surface')
const serial = surface.GetSerial()
if (!Number.isSafeInteger(serial) || serial < 1) throw new Error('Missing host serial')
surface.ApplyHost(serial, 'Zoooo UI', 'Unreal Engine    /    Host ' + String(serial).padStart(2, '0'),
  serial % 2 ? '6455FF' : '09856F')
