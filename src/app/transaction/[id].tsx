import { router, useLocalSearchParams } from 'expo-router'
import { useState } from 'react'
import { Dimensions, Text, View } from 'react-native'

import { Button } from '@/components/Button'
import { CurrencyInput } from '@/components/CurrencyInput'
import { Input } from '@/components/Input'
import { TransactionType } from '@/components/TransactionType'
import { useTargets } from '@/contexts/TargetsContext'
import { colors } from '@/theme/colors'
import { fontFamily } from '@/theme/font-family'
import { TransactionTypes } from '@/types/TransactionTypes'

export default function Transaction() {
  const params = useLocalSearchParams<{ id: string }>()

  const { width } = Dimensions.get('window')
  const isSmallScreen = width < 380

  const { addTransaction } = useTargets()

  const [type, setType] = useState(TransactionTypes.Input)
  const [value, setValue] = useState<number | null>(0)
  const [reason, setReason] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  function handleSave() {
    if (!value || value <= 0) {
      alert('Informe um valor válido.')
      return
    }

    if (!reason.trim()) {
      alert('Informe o motivo da transação.')
      return
    }

    setIsLoading(true)

    try {
      addTransaction(params.id, reason, value, type)

      alert('Transação salva com sucesso!')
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
          Nova transação
        </Text>

        <Text
          style={{
            color: colors.gray[500],
            fontSize: 14,
            fontFamily: fontFamily.regular,
            marginBottom: isSmallScreen ? 24 : 32,
          }}
        >
          A cada valor guardado você fica mais próximo da sua meta. Se esforce
          para guardar e evitar retirar.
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
          <TransactionType selected={type} onChange={setType} />

          <CurrencyInput
            label="Valor"
            value={value}
            onChangeValue={setValue}
          />

          <Input
            label="Motivo"
            placeholder="Ex: Guardar dinheiro do mês"
            value={reason}
            onChangeText={setReason}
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
        <Button title="Salvar" onPress={handleSave} isLoading={isLoading} />

        <View style={{ height: 12 }} />

        <Button title="Voltar" onPress={() => router.back()} />
      </View>
    </View>
  )
}