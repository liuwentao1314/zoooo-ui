import { readFileSync } from 'node:fs'
import { strict as assert } from 'node:assert'
import { runInNewContext } from 'node:vm'

const calls = []
let dispatch
const native = {
  Events: { Add(listener) { dispatch = listener } },
  Present(...args) { calls.push(args); return true },
  OpenDialog(...args) { calls.push(args); return true },
  CloseDialog() { calls.push('close') },
  SetPending(value) { calls.push(value) },
  HideSurface() { calls.push('hide') }
}
const sdk = {}
runInNewContext(readFileSync(process.argv[2], 'utf8'), {
  exports: sdk,
  require(name) {
    assert.equal(name, 'puerts')
    return { argv: { getByName(name) { assert.equal(name, 'zooooUI'); return native } } }
  }
})
const { Button, Dialog, Panel } = sdk
const options = {
  title: 'Leave?', material: 'glass',
  actions: [{ text: 'Stay' }, { text: 'Leave', type: 'destructive', onPress: () => Dialog.setPending(true) }],
  afterClose: () => calls.push('released')
}
assert.throws(() => Panel.show({title: ' '}))
assert.throws(() => Dialog.show({...options, actions: [...options.actions, {text:'third'}]}))
Button.show({text:'Open', onPress: () => Dialog.show(options)})
dispatch('press')
assert.deepEqual(calls.at(-1), ['Leave?', true, 'Stay', 'Leave', true])
assert.throws(() => Dialog.show(options))
dispatch('confirm')
assert.equal(calls.at(-1), true)
Dialog.setPending(false)
dispatch('escape')
assert.equal(calls.at(-1), 'close')
dispatch('closed')
dispatch('closed')
assert.equal(calls.filter(x => x === 'released').length, 1)
Button.hide()
dispatch('press')
assert.equal(calls.at(-1), 'hide')
Dialog.show(options)
dispatch('cancel')
assert.equal(calls.at(-1), 'close')
