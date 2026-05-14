import { Text, TextInput, TextInputProps, View } from 'react-native'

import { colors } from '@/theme/colors'
import { fontFamily } from '@/theme/font-family'

type Props = TextInputProps & {
  label: string
}

export function Input({ label, ...rest }: Props) {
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

      <TextInput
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
        placeholderTextColor={colors.gray[500]}
        {...rest}
      />
    </View>
  )
}