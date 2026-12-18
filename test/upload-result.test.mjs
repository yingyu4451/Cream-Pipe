import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  autoLiveBranch,
  branchLiveStatus,
  extractBuildId
} from '../src/shared/upload-result.js'

test('autoLiveBranch：只把真实分支当作自动上线目标', () => {
  assert.equal(autoLiveBranch('beta'), 'beta')
  assert.equal(autoLiveBranch('  internal/qa  '), 'internal/qa')
  assert.equal(autoLiveBranch(''), '')
  assert.equal(autoLiveBranch('   '), '')
  assert.equal(autoLiveBranch(null), '')
  assert.equal(autoLiveBranch('default'), '')
  assert.equal(autoLiveBranch('public'), '')
})

test('extractBuildId：取日志里最后一个 BuildID，找不到返回空', () => {
  assert.equal(
    extractBuildId(['Building depot...', 'Uploaded build (BuildID 111)', 'Done: (BuildID 222)']),
    '222'
  )
  assert.equal(extractBuildId('no build id here'), '')
  assert.equal(extractBuildId([]), '')
  assert.equal(extractBuildId(null), '')
})

test('branchLiveStatus：区分已上线、旧构建和分支不存在', () => {
  const betas = [
    { betakey: 'beta', buildid: '222' },
    { betakey: 'qa', buildid: '111' },
    { betakey: 'empty', buildid: '' }
  ]
  assert.equal(branchLiveStatus(betas, 'beta', '222'), 'live')
  assert.equal(branchLiveStatus(betas, 'beta', '333'), 'stale')
  assert.equal(branchLiveStatus(betas, 'qa', '222'), 'stale')
  assert.equal(branchLiveStatus(betas, 'empty', '222'), 'stale')
  assert.equal(branchLiveStatus(betas, 'missing', '222'), 'missing')
  assert.equal(branchLiveStatus(betas, '', '222'), 'missing')
  assert.equal(branchLiveStatus(null, 'beta', '222'), 'missing')
})
