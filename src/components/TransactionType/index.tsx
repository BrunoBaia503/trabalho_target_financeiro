import { Pressable, Text, View } from 'react-native'

import { colors } from '@/theme/colors'
import { fontFamily } from '@/theme/font-family'
import { TransactionTypes } from '@/types/TransactionTypes'

type Props = {
  selected: TransactionTypes
  onChange: (type: TransactionTypes) => void
}

export function TransactionType({ selected, onChange }: Props) {
  return (
    <View style={{ flexDirection: 'row', gap: 12 }}>
      <Pressable
        onPress={() => onChange(TransactionTypes.Input)}
        style={{
          flex: 1,
          height: 52,
          borderRadius: 8,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor:
            selected === TransactionTypes.Input
              ? colors.blue[500]
              : colors.white,
          borderWidth: 1,
          borderColor:
            selected === TransactionTypes.Input
              ? colors.blue[500]
              : colors.gray[300],
        }}
      >
        <Text
          style={{
            color:
              selected === TransactionTypes.Input
                ? colors.white
                : colors.gray[500],
            fontFamily: fontFamily.bold,
          }}
        >
          ↑ Guardar
        </Text>
      </Pressable>

      <Pressable
        onPress={() => onChange(TransactionTypes.Output)}
        style={{
          flex: 1,
          height: 52,
          borderRadius: 8,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor:
            selected === TransactionTypes.Output
              ? colors.blue[500]
              : colors.white,
          borderWidth: 1,
          borderColor:
            selected === TransactionTypes.Output
              ? colors.blue[500]
              : colors.gray[300],
        }}
      >
        <Text
          style={{
            color:
              selected === TransactionTypes.Output
                ? colors.white
                : colors.gray[500],
            fontFamily: fontFamily.bold,
          }}
        >
          ↓ Resgatar
        </Text>
      </Pressable>
    </View>
  )
}