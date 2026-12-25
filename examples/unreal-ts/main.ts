import { Button, Dialog, Panel, UI } from '@zoooo/ue'

UI.setCursorVisible(true)

function start() {
  Button.show({ text: 'Open Zoooo UI', focus: true, onPress: openDialog })
}

function openDialog() {
  let next = start
  Dialog.show({
    title: 'Show the TypeScript demo?',
    material: 'glass',
    actions: [
      { text: 'Cancel' },
      { text: 'Continue', onPress: () => {
        next = showResult
        Dialog.close()
      } }
    ],
    afterClose: () => next()
  })
  Button.hide()
}

function showResult() {
  Panel.show({
    title: 'Hello from TypeScript',
    button: { text: 'Start again', focus: true, onPress: start }
  })
}

start()
