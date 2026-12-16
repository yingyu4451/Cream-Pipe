/** 把主进程/缓存补到的平台合并进 depot 列表（只补 platform 为空的项） */
export function applyPlatformsToDepotList(list, byId) {
  return (list || []).map((d) => {
    if (d.platform) return d
    const hit = byId?.[String(d.depotId)]
    if (!hit?.platform) return d
    return {
      ...d,
      platform: hit.platform,
      platformLabel: hit.platformLabel || hit.platform,
      os: d.os || hit.os || '',
      osarch: d.osarch || hit.osarch || '',
      size: d.size || hit.size || 0
    }
  })
}
