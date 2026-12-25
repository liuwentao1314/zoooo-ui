import { DialogFrame, type ConfirmationProps } from '@zoooo/react/dialog'

export function ThreeActionDialog(props:ConfirmationProps) {
  const { actions } = props.preset
  if(actions.length!==3 || (props.preset.initialFocus ?? actions[0].id) !== actions[0].id || actions[1].role!=='primary' || actions[2].role!=='destructive')
    throw Error('Expected secondary, primary, destructive')
  return <DialogFrame {...props} count={3}/>
}
