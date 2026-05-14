import { Text, View } from 'react-native'
import CurrencyInputLib from 'react-native-currency-input'

import { colors } from '@/theme/colors'
import { fontFamily } from '@/theme/font-family'

type Props = {
  label: string
  value: number | null
  onChangeValue: (value: number | null) => void
}

export function CurrencyInput({ label, value, onChangeValue }: Props) {
  return (
    <View style={{ width: '100%', gap: 8 }}>
      <Text
        style={{
          color: colors.gray[500],
          fontSize: 12,
          fontFamily: fontFamily.medium,
        }}
      >
        {label}
      </Text>

      <CurrencyInputLib
        value={value}
        onChangeValue={onChangeValue}
        delimiter="."
        separator=","
        precision={2}
        prefix="R$ "
        placeholder="R$ 0,00"
        placeholderTextColor={colors.gray[500]}
        style={{
          width: '100%',
          height: 52,
          borderWidth: 1,
          borderColor: colors.gray[300],
          borderRadius: 8,
          paddingHorizontal: 14,
          color: colors.black,
          fontFamily: fontFamily.regular,
          fontSize: 14,
        }}
      />
    </View>
  )
}