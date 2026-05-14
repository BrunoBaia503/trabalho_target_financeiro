import { View } from 'react-native'

import { colors } from '@/theme/colors'

type Props = {
  percentage: number
}

export function Progress({ percentage }: Props) {
  const safePercentage = Math.max(0, Math.min(percentage, 100))

  return (
    <View
      style={{
        width: '100%',
        height: 8,
        borderRadius: 999,
        backgroundColor: colors.gray[200],
        overflow: 'hidden',
      }}
    >
      <View
        style={{
          width: `${safePercentage}%`,
          height: '100%',
          borderRadius: 999,
          backgroundColor: colors.blue[500],
        }}
      />
    </View>
  )
}