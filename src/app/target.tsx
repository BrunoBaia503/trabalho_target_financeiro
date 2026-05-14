import { router } from 'expo-router'
import { useState } from 'react'
import { Dimensions, Text, View } from 'react-native'

import { Button } from '@/components/Button'
import { CurrencyInput } from '@/components/CurrencyInput'
import { Input } from '@/components/Input'
import { useTargets } from '@/contexts/TargetsContext'
import { colors } from '@/theme/colors'
import { fontFamily } from '@/theme/font-family'

export default function Target() {
  const { width } = Dimensions.get('window')
  const isSmallScreen = width < 380

  const { addTarget } = useTargets()

  const [name, setName] = useState('')
  const [amount, setAmount] = useState<number | null>(0)
  const [isLoading, setIsLoading] = useState(false)

  function handleSave() {
    if (!name.trim()) {
      alert('Informe o nome da meta.')
      return
    }

    if (!amount || amount <= 0) {
      alert('Informe um valor válido para a meta.')
      return
    }

    setIsLoading(true)

    try {
      addTarget(name, amount)

      alert('Meta criada com sucesso!')
      router.back()
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <View
        style={{
          flex: 1,
          padding: isSmallScreen ? 16 : 24,
        }}
      >
        <Text
          style={{
            color: colors.black,
            fontSize: isSmallScreen ? 22 : 26,
            fontFamily: fontFamily.bold,
            marginBottom: 8,
          }}
        >
          Nova meta
        </Text>

        <Text
          style={{
            color: colors.gray[500],
            fontSize: 14,
            fontFamily: fontFamily.regular,
            marginBottom: isSmallScreen ? 24 : 32,
          }}
        >
          Cadastre uma nova meta financeira para acompanhar seu progresso.
        </Text>

        <View
          style={{
            width: '100%',
            padding: isSmallScreen ? 14 : 16,
            borderWidth: 1,
            borderColor: colors.gray[200],
            borderRadius: 12,
            gap: 20,
          }}
        >
          <Input
            label="Nome da meta"
            placeholder="Ex: Apple Watch"
            value={name}
            onChangeText={setName}
          />

          <CurrencyInput
            label="Valor da meta"
            value={amount}
            onChangeValue={setAmount}
          />
        </View>
      </View>

      <View
        style={{
          paddingHorizontal: isSmallScreen ? 16 : 24,
          paddingTop: 12,
          paddingBottom: 24,
          borderTopWidth: 1,
          borderTopColor: colors.gray[200],
        }}
      >
        <Button title="Salvar meta" onPress={handleSave} isLoading={isLoading} />

        <View style={{ height: 12 }} />

        <Button title="Voltar" onPress={() => router.back()} />
      </View>
    </View>
  )
}