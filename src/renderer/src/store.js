/**
 * 兼容入口：组件仍然统一从 '../store.js' 导入。
 * 具体实现按领域拆在 ./stores/ 下；这里只保留相同的具名导出，不放业务逻辑。
 */

export { state, PLATFORM_LABEL, selectedApp, canRun } from './stores/state.js'
export { boot } from './stores/boot.js'
export {
  onboardGo,
  onboardDetect,
  onboardMode,
  onboardPickFolder,
  onboardApplySdk,
  testTypedLogin,
  onboardSaveAccount,
  startOnboard,
  checkLogin,
  openForget,
  closeForget,
  doForgetLogin,
  finishOnboard
} from './stores/onboarding.js'
export {
  loadUpdateInfo,
  checkUpdateNow,
  downloadUpdateNow,
  cancelUpdateDownload,
  installUpdateNow,
  openReleases
} from './stores/update.js'
export {
  refreshApiKeyState,
  loadBuildPanel,
  clearBuildPanel,
  openBuildsDialog,
  closeBuildsDialog,
  setBuildLive
} from './stores/buildPanel.js'
export { rescan, reloadDetail } from './stores/appData.js'
export {
  refreshScriptUpdate,
  updateBuildScripts,
  selectApp,
  ignoreProblem,
  ignoreProblemThisRun,
  restoreProblemThisRun,
  setActiveDepot,
  setAppOrder,
  depotUploadEnabled,
  toggleDepotUpload,
  loadHistory,
  setBranch,
  renameApp,
  goSettings
} from './stores/apps.js'
export {
  FOLDER_COLORS,
  setFolderOrder,
  folderOfApp,
  createFolder,
  setFolderColor,
  setFolderAlpha,
  folderAlphaOf,
  renameFolder,
  toggleFolder,
  deleteFolder,
  assignAppFolder
} from './stores/folders.js'
export { toast } from './stores/toast.js'
export {
  openWizard,
  closeWizard,
  wizardAppIdChanged,
  wizardNameChanged,
  wizardTogglePlatform,
  wizardMovePlatform,
  wizardSetDepotId,
  wizardSetRoot,
  wizardPickRoot,
  pickContentRoot,
  wizardLookup,
  wizardClearLookup,
  wizardToggleSteamDepot,
  wizardApplyAllSteam,
  selectedPicks,
  submitWizard
} from './stores/wizard.js'
export {
  verifyAgainstSteam,
  toggleSyncPick,
  syncPickAll,
  syncAddSelected,
  clearVerify
} from './stores/sync.js'
export {
  openDepotSlide,
  slideLoadApp,
  slideLookupBackend,
  slideDepotHint,
  closeDepotSlide,
  archOptionsFor,
  setDepotPlatform,
  submitDepotSlide,
  pickDepotRoot
} from './stores/depot-slide.js'
export { loadKnownApps, publicName } from './stores/appMeta.js'
export {
  openOrphanDialog,
  closeOrphanDialog,
  submitOrphanDialog,
  openDrawer,
  closeDrawer,
  saveApp,
  saveDepot,
  addDepotToApp,
  deleteDepot,
  openVdf,
  openDeleteDialog,
  closeDeleteDialog,
  confirmDelete
} from './stores/appDialogs.js'
export {
  verifyUploadedBuild,
  clearLogs,
  runCheck,
  runBuild,
  submitPassword,
  submitGuardCode,
  cancelGuardPrompt,
  cancelPasswordPrompt,
  openLogin,
  cancelRun,
  answerPrompt,
  pushLog,
  runCheckAll
} from './stores/run.js'
export {
  ZOOM_MIN_PCT,
  ZOOM_MAX_PCT,
  ZOOM_STEP_PCT,
  clampZoomPct,
  setZoom,
  setZoomPercent,
  zoomStep,
  zoomReset
} from './stores/zoom.js'
export { wireEvents } from './stores/events.js'
export {
  setDropOver,
  closeDrop,
  dropLookupBackend,
  dropSyncDepot,
  dropAnalyze,
  dropApply
} from './stores/drop.js'
export {
  openClearAchievements,
  closeClearAchievements,
  clearAchievementsNow
} from './stores/achievements.js'
export { runPreflight, clearPreflight } from './stores/preflight.js'
export { setAppVerbose, setAppLocal, setDepotUserConfig } from './stores/appSettings.js'
export {
  loadLocalStatus,
  loadLocalDevCfg,
  startLocalServer,
  stopLocalServer,
  openLocalServer,
  enableLocalDevCfg,
  resetLocalFlow,
  runLocalSetup
} from './stores/local-server.js'
