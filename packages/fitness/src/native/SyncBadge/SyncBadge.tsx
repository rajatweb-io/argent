import { Badge } from '@rajatweb/argent-native'
import type { StyleProp, ViewStyle } from 'react-native'
import { syncText, type SyncBadgeContract } from '../../core'

export type SyncBadgeProps = SyncBadgeContract & {
  style?: StyleProp<ViewStyle>
}

/** "Synced" in green, "2 to sync" in amber, "Offline" in red. The words carry the meaning. */
export function SyncBadge({ pending, offline = false, style }: SyncBadgeProps) {
  const tone = offline ? 'danger' : pending > 0 ? 'warning' : 'success'
  return (
    <Badge tone={tone} style={style}>
      {syncText(pending, offline)}
    </Badge>
  )
}
