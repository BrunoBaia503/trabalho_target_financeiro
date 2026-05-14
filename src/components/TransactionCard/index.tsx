import { Pressable, Text, View } from 'react-native'

import { colors } from '@/theme/colors'
import { fontFamily } from '@/theme/font-family'
import { TransactionTypes } from '@/types/TransactionTypes'

type Props = {
  title: string
  value: string
  type: TransactionTypes
  onRemove?: () => void
}

export function TransactionCard({ title, value, type, onRemove }: Props) {
  const isInput = type === TransactionTypes.Input

  return (
    <View
      style={{
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: colors.gray[200],
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <View style={{ flex: 1, paddingRight: 12 }}>
        <Text
          style={{
            color: colors.black,
            fontSize: 14,
            fontFamily: fontFamily.bold,
          }}
        >
          {isInput ? '↑ ' : '↓ '}
          {title}
        </Text>

        <Text
          style={{
            color: colors.gray[500],
            fontSize: 12,
            fontFamily: fontFamily.regular,
            marginTop: 4,
          }}
        >
          {isInput ? 'Entrada' : 'Saída'}
        </Text>
      </View>

      <View
        style={{
          alignItems: 'flex-end',
          flexDirection: 'row',
          gap: 12,
        }}
      >
        <Text
          style={{
            color: isInput ? colors.green[500] : colors.red[400],
            fontSize: 14,
            fontFamily: fontFamily.bold,
          }}
        >
          {value}
        </Text>

        {onRemove && (
          <Pressable
            onPress={onRemove}
            style={{
              width: 28,
              height: 28,
              borderRadius: 14,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text
              style={{
                color: colors.gray[500],
                fontSize: 18,
                fontFamily: fontFamily.bold,
              }}
            >
              ×
            </Text>
          </Pressable>
        )}
      </View>
    </View>
  )
}