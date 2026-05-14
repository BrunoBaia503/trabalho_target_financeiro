import { LinearGradient } from 'expo-linear-gradient'
import { Text, View } from 'react-native'

import { colors } from '@/theme/colors'
import { fontFamily } from '@/theme/font-family'

type Props = {
  total: string
  input: string
  output: string
}

export function HomeHeader({ total, input, output }: Props) {
  return (
    <LinearGradient
      colors={[colors.blue[500], colors.blue[800]]}
      style={{
        width: '100%',
        paddingTop: 56,
        paddingHorizontal: 24,
        paddingBottom: 32,
      }}
    >
      <Text
        style={{
          color: colors.white,
          fontSize: 12,
          fontFamily: fontFamily.regular,
        }}
      >
        Total que você possui
      </Text>

      <Text
        style={{
          color: colors.white,
          fontSize: 32,
          fontFamily: fontFamily.bold,
          marginTop: 8,
        }}
      >
        {total}
      </Text>

      <View
        style={{
          height: 1,
          backgroundColor: colors.blue[400],
          marginVertical: 24,
          opacity: 0.6,
        }}
      />

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}
      >
        <View>
          <Text
            style={{
              color: colors.green[500],
              fontSize: 12,
              fontFamily: fontFamily.medium,
            }}
          >
            ↑ Entrada
          </Text>

          <Text
            style={{
              color: colors.white,
              fontSize: 14,
              fontFamily: fontFamily.bold,
              marginTop: 4,
            }}
          >
            {input}
          </Text>
        </View>

        <View>
          <Text
            style={{
              color: colors.red[400],
              fontSize: 12,
              fontFamily: fontFamily.medium,
              textAlign: 'right',
            }}
          >
            ↓ Saídas
          </Text>

          <Text
            style={{
              color: colors.white,
              fontSize: 14,
              fontFamily: fontFamily.bold,
              marginTop: 4,
              textAlign: 'right',
            }}
          >
            {output}
          </Text>
        </View>
      </View>
    </LinearGradient>
  )
}