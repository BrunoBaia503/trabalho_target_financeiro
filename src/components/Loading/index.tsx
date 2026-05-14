import { ActivityIndicator, View } from 'react-native'

import { colors } from '@/theme/colors'

export function Loading() {
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <ActivityIndicator color={colors.blue[500]} size="large" />
    </View>
  )
}