import { Pressable, Text, View } from 'react-native'

import { Progress } from '@/components/Progress'
import { colors } from '@/theme/colors'
import { fontFamily } from '@/theme/font-family'

type Props = {
  name: string
  current: string
  target: string
  percentage: number
  onPress: () => void
}

export function TargetCard({
  name,
  current,
  target,
  percentage,
  onPress,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        width: '100%',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: colors.gray[200],
        backgroundColor: colors.white,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <View style={{ flex: 1, paddingRight: 12 }}>
          <Text
            style={{
              color: colors.black,
              fontSize: 15,
              fontFamily: fontFamily.bold,
            }}
          >
            {name}
          </Text>

          <Text
            style={{
              color: colors.gray[500],
              fontSize: 12,
              fontFamily: fontFamily.regular,
              marginTop: 6,
            }}
          >
            {current} de {target}
          </Text>
        </View>

        <Text
          style={{
            color: colors.gray[500],
            fontSize: 22,
          }}
        >
          ›
        </Text>
      </View>

      <View style={{ marginTop: 14 }}>
        <Progress percentage={percentage} />
      </View>
    </Pressable>
  )
}