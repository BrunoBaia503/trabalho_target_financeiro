import { ActivityIndicator, Pressable, PressableProps, Text } from 'react-native'

import { colors } from '@/theme/colors'
import { fontFamily } from '@/theme/font-family'

type Props = PressableProps & {
  title: string
  isLoading?: boolean
}

export function Button({ title, isLoading = false, ...rest }: Props) {
  return (
    <Pressable
      style={({ pressed }) => ({
        width: '100%',
        height: 52,
        backgroundColor: colors.blue[500],
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: isLoading || pressed ? 0.7 : 1,
        transform: [{ scale: pressed ? 0.98 : 1 }],
      })}
      disabled={isLoading}
      {...rest}
    >
      {isLoading ? (
        <ActivityIndicator color={colors.white} />
      ) : (
        <Text
          style={{
            color: colors.white,
            fontSize: 14,
            fontFamily: fontFamily.bold,
          }}
        >
          {title}
        </Text>
      )}
    </Pressable>
  )
}