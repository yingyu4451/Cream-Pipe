import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  BASE_EXCLUSION_EXAMPLES,
  exclusionExamplesFor,
  resolveExclusionExamples
} from '../src/shared/exclusion-examples.js'

test('基础阻挡示例包含日志、符号与常见调试文件规则', () => {
  assert.deepEqual(BASE_EXCLUSION_EXAMPLES, [
    '*.pdb',
    '*.log',
    '*.ps1',
    '*.bat',
    '*.cmd',
    'logs\\*',
    'tools\\*',
    'steam_appid.txt',
    '*BurstDebugInformation_DoNotShip\\*'
  ])
})

test('按平台追加示例规则，且不会修改共享的基础数组', () => {
  assert.deepEqual(exclusionExamplesFor('win64'), BASE_EXCLUSION_EXAMPLES)

  const mac = exclusionExamplesFor('macos')
  assert.deepEqual(mac.slice(-2), ['*.dSYM\\*', '*.sym'])
  assert.equal(BASE_EXCLUSION_EXAMPLES.includes('*.dSYM\\*'), false)

  const linux = exclusionExamplesFor('linuxarm64')
  assert.deepEqual(linux.slice(-2), ['*.debug', '*.sym'])
  assert.equal(BASE_EXCLUSION_EXAMPLES.includes('*.debug'), false)

  assert.deepEqual(exclusionExamplesFor('linux'), [...BASE_EXCLUSION_EXAMPLES, '*.debug', '*.sym'])
  assert.deepEqual(exclusionExamplesFor(''), BASE_EXCLUSION_EXAMPLES)
})

test('resolveExclusionExamples：默认空，开启才加，显式规则优先', () => {
  assert.deepEqual(resolveExclusionExamples({ platform: 'win64' }), [])
  assert.deepEqual(resolveExclusionExamples({ enabled: false, platform: 'win64' }), [])
  assert.deepEqual(resolveExclusionExamples({ enabled: true, platform: 'macos' }), exclusionExamplesFor('macos'))
  assert.deepEqual(
    resolveExclusionExamples({ explicit: ['custom\\*'], enabled: true, platform: 'win64' }),
    ['custom\\*']
  )
  assert.deepEqual(resolveExclusionExamples({ explicit: [], enabled: true, platform: 'win64' }), [])
})
