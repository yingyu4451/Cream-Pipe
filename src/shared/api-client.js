/**
 * 渲染层唯一能碰到后端的入口（桌面版走 Electron IPC，网页版走 HTTP/SSE）。
 *
 * io = {
 *   platform: NodeJS.Platform,
 *   isWeb: boolean,
 *   invoke(channel, ...args): Promise<any>,
 *   subscribe(channel, handler): () => void,
 *   pathFor?(file): string,
 *   uploadDrop?(file): Promise<{ok:boolean, path?:string, error?:string}>
 *   uploadFolder?(folder, onProgress?): Promise<{ok:boolean, path?:string, error?:string}>
 * }
 *
 * 只暴露具体能力，不把底层传输（ipcRenderer / fetch / EventSource）交给页面。
 */
export function createApi(io) {
  const invoke = io.invoke
  const subscribe = io.subscribe
  const pathFor = io.pathFor || (() => '')
  return {
    platform: io.platform,
    isWeb: !!io.isWeb,

    settings: {
      get: () => invoke('settings:get'),
      save: (patch) => invoke('settings:save', patch),
      setOnboarded: (on) => invoke('settings:onboarded', on),
      setPassword: (pw) => invoke('cred:set', pw),
      clearPassword: () => invoke('cred:clear'),
      pickFolder: (current) => invoke('sdk:pickFolder', current)
    },

    sdk: {
      status: () => invoke('sdk:status'),
      detect: () => invoke('sdk:detect'),
      scan: () => invoke('sdk:scan'),
      app: (dirName) => invoke('sdk:app', dirName),
      history: () => invoke('sdk:history'),
      log: (file) => invoke('sdk:log', file),
      installScripts: () => invoke('sdk:installScripts'),
      scriptsState: () => invoke('sdk:scriptsState')
    },

    login: {
      state: () => invoke('login:state'),
      test: (account, password, guardCode) => invoke('login:test', { account, password, guardCode }),
      onProgress: (h) => subscribe('login:progress', h),
      describe: () => invoke('login:describe'),
      forget: () => invoke('login:forget'),
      consoleOpen: (account) => invoke('login:consoleOpen', { account }),
      consoleInput: (id, data) => invoke('login:consoleInput', { id, data }),
      consoleResize: (id, cols, rows) => invoke('login:consoleResize', { id, cols, rows }),
      consoleClose: () => invoke('login:consoleClose'),
      onConsoleData: (h) => subscribe('login:console:data', h),
      onConsoleExit: (h) => subscribe('login:console:exit', h),
      onConsoleMobile: (h) => subscribe('login:console:mobile', h)
    },

    vdf: {
      setBranch: (dirName, branch) => invoke('vdf:setBranch', { dirName, branch })
    },

    app: {
      defaults: (q) => invoke('app:defaults', q || {}),
      create: (spec) => invoke('app:create', spec),
      update: (dirName, patch) => invoke('app:update', { dirName, patch }),
      updateDepot: (dirName, depotFile, patch) =>
        invoke('app:updateDepot', { dirName, depotFile, patch }),
      addDepot: (dirName, spec) => invoke('app:addDepot', { dirName, spec }),
      removeDepot: (dirName, depotFile) => invoke('app:removeDepot', { dirName, depotFile }),
      rename: (dirName, newName) => invoke('app:rename', { dirName, newName }),
      orphans: () => invoke('app:orphans'),
      adoptOrphans: (name) => invoke('app:adoptOrphans', { name }),
      ensureContentDir: (dirName, depotFile) =>
        invoke('app:ensureContentDir', { dirName, depotFile }),
      syncDepotRoots: (dirName, projectDir) =>
        invoke('app:syncDepotRoots', { dirName, projectDir }),
      previewDelete: (dirName) => invoke('app:previewDelete', { dirName }),
      delete: (dirName, deleteContent) => invoke('app:delete', { dirName, deleteContent }),
      openVdf: (dirName, depotFile) => invoke('app:openVdf', { dirName, depotFile }),
      publicName: (appId) => invoke('app:publicName', { appId }),
      knownApps: () => invoke('app:knownApps'),
      preflight: (dirName, depotId) => invoke('app:preflight', { dirName, depotId }),
      ignoreProblem: (dirName, text, on) =>
        invoke('app:ignoreProblem', { dirName, text, on }),
      setDepotUpload: (dirName, depotId, enabled) =>
        invoke('app:setDepotUpload', { dirName, depotId, enabled })
    },

    local: {
      status: () => invoke('local:status'),
      start: (port) => invoke('local:start', { port }),
      stop: () => invoke('local:stop'),
      devcfg: (port) => invoke('local:devcfg', { port }),
      enableDevcfg: (port) => invoke('local:enableDevcfg', { port }),
      open: () => invoke('local:open')
    },

    meta: {
      setDepot: (depotId, meta) => invoke('meta:setDepot', { depotId, meta }),
      allDepots: () => invoke('meta:allDepots'),
      rememberAppId: (appId, name) => invoke('meta:rememberAppId', { appId, name })
    },

    steam: {
      setKey: (key) => invoke('api:setKey', key),
      clearKey: () => invoke('api:clearKey'),
      keyState: () => invoke('api:keyState'),
      testKey: () => invoke('api:testKey'),
      verifyApp: (dirName, via, token) => invoke('api:verifyApp', { dirName, via, token }),
      appDepots: (appId, via, token) => invoke('api:appDepots', { appId, via, token }),
      builds: (appId, via) => invoke('api:builds', { appId, via }),
      betas: (appId) => invoke('api:betas', { appId }),
      setBuildLive: (appId, buildId, branch) =>
        invoke('api:setBuildLive', { appId, buildId, branch }),
      onDepotPlatforms: (h) => subscribe('steam:depotPlatforms', h),
      onAppMeta: (h) => subscribe('steam:appMeta', h),
      clearAchievements: (dirName) => invoke('achievements:clear', { dirName })
    },

    notify: (title, body) => invoke('notify', { title, body }),

    drop: {
      pathFor,
      upload: io.uploadDrop || null,
      uploadFolder: io.uploadFolder || null,
      analyze: (target) => invoke('drop:analyze', { target }),
      apply: (spec) => invoke('drop:apply', spec),
      cleanup: () => invoke('drop:cleanup'),
      onProgress: (h) => subscribe('drop:progress', h)
    },

    run: {
      check: (dirName) => invoke('run:check', { dirName }),
      build: (dirName, preview, password, local, guardCode) =>
        invoke('run:build', { dirName, preview, password, local, guardCode }),
      cancel: (runId) => invoke('run:cancel', runId),
      input: (runId, text) => invoke('run:input', { runId, text }),
      login: () => invoke('run:login'),
      list: () => invoke('run:list'),
      onData: (h) => subscribe('run:data', h),
      onPrompt: (h) => subscribe('run:prompt', h),
      onExit: (h) => subscribe('run:exit', h)
    },

    shell: {
      openPath: (p) => invoke('shell:openPath', p),
      openExternal: (url) => invoke('shell:openExternal', url)
    },

    win: {
      minimize: () => invoke('win:minimize'),
      maximize: () => invoke('win:maximize'),
      close: () => invoke('win:close'),
      state: () => invoke('win:state'),
      onMaximized: (cb) => subscribe('win:maximized', cb)
    },

    ui: {
      zoom: (factor) => invoke('ui:zoom', factor)
    },

    update: {
      info: () => invoke('update:info'),
      check: () => invoke('update:check'),
      download: (url, name) => invoke('update:download', { url, name }),
      cancelDownload: () => invoke('update:cancelDownload'),
      install: (p) => invoke('update:install', { path: p }),
      openReleases: () => invoke('update:openReleases'),
      cleanup: () => invoke('update:cleanup'),
      onProgress: (h) => subscribe('update:progress', h)
    }
  }
}
