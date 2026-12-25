// Compiled next to the core and extension declarations in the standalone distribution.
export { Button, ActionPair, type ButtonProps } from './index.js'
export { ConfirmationDialog, ConfirmationDialog as Dialog, type ConfirmationProps } from './dialog.js'
export { GlassPanel } from './glass.js'
export * from './protocol.js'
export * from './extensions/index.js'
export {
  Button as PlaygroundButton, type ButtonProps as PlaygroundButtonProps,
  SegmentedTabs as Tabs, LiquidGlassSwitch as Switch
} from './extensions/index.js'
export { ThreeActionDialog } from './extensions/three.js'
export * from './extensions/photos.js'
