import { router, useLocalSearchParams } from 'expo-router'
import { Alert, ScrollView, Text, View } from 'react-native'

import { Button } from '@/components/Button'
import { Progress } from '@/components/Progress'
import { TransactionCard } from '@/components/TransactionCard'
import { useTargets } from '@/contexts/TargetsContext'
import { colors } from '@/theme/colors'
import { fontFamily } from '@/theme/font-family'
import { TransactionTypes } from '@/types/TransactionTypes'

export default function InProgress() {
  const params = useLocalSearchParams<{ id: string }>()

  const {
    getTargetById,
    getTransactionsByTargetId,
    getCurrentAmountByTargetId,
    getPercentageByTargetId,
    removeTransaction,
    removeTarget,
    formatCurrency,
  } = useTargets()

  const target = getTargetById(params.id)
  const transactions = getTransactionsByTargetId(params.id)
  const currentAmount = getCurrentAmountByTargetId(params.id)
  const percentage = getPercentageByTargetId(params.id)

  function handleRemoveTransaction(transactionId: string) {
    Alert.alert(
      'Excluir transação',
      'Deseja excluir esta transação?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            await removeTransaction(transactionId)
          },
        },
      ]
    )
  }

  function handleRemoveTarget() {
    Alert.alert(
      'Excluir meta',
      'Deseja excluir esta meta? Todas as transações dela também serão apagadas.',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            await removeTarget(params.id)
            router.back()
          },
        },
      ]
    )
  }

  if (!target) {
    return (
      <View
        style={{
          flex: 1,
          padding: 24,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors.white,
        }}
      >
        <Text
          style={{
            color: colors.black,
            fontSize: 20,
            fontFamily: fontFamily.bold,
            textAlign: 'center',
          }}
        >
          Meta não encontrada
        </Text>

        <View style={{ height: 24 }} />

        <Button title="Voltar" onPress={() => router.back()} />
      </View>
    )
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 24,
          paddingBottom: 32,
        }}
        showsVerticalScrollIndicator={false}
      >
        <Text
          style={{
            color: colors.gray[500],
            fontSize: 12,
            fontFamily: fontFamily.medium,
          }}
        >
          Meta
        </Text>

        <Text
          style={{
            color: colors.black,
            fontSize: 26,
            fontFamily: fontFamily.bold,
            marginTop: 8,
          }}
        >
          {target.name}
        </Text>

        <Text
          style={{
            color: colors.gray[500],
            fontSize: 13,
            fontFamily: fontFamily.regular,
            marginTop: 8,
          }}
        >
          Identificador da meta: {params.id}
        </Text>

        <View
          style={{
            marginTop: 32,
            padding: 16,
            borderWidth: 1,
            borderColor: colors.gray[200],
            borderRadius: 12,
          }}
        >
          <Text
            style={{
              color: colors.black,
              fontSize: 16,
              fontFamily: fontFamily.bold,
              marginBottom: 16,
            }}
          >
            Progresso da meta
          </Text>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 8,
            }}
          >
            <Text
              style={{
                color: colors.black,
                fontSize: 14,
                fontFamily: fontFamily.bold,
              }}
            >
              {formatCurrency(currentAmount)}
            </Text>

            <Text
              style={{
                color: colors.gray[500],
                fontSize: 14,
                fontFamily: fontFamily.regular,
              }}
            >
              {formatCurrency(target.amount)}
            </Text>
          </View>

          <Progress percentage={percentage} />

          <Text
            style={{
              color: colors.blue[500],
              fontSize: 12,
              fontFamily: fontFamily.bold,
              marginTop: 8,
              textAlign: 'right',
            }}
          >
            {percentage}%
          </Text>
        </View>

        <View style={{ marginTop: 32 }}>
          <Text
            style={{
              color: colors.black,
              fontSize: 18,
              fontFamily: fontFamily.bold,
              marginBottom: 4,
            }}
          >
            Transações
          </Text>

          <Text
            style={{
              color: colors.gray[500],
              fontSize: 13,
              fontFamily: fontFamily.regular,
              marginBottom: 16,
            }}
          >
            Histórico de movimentações desta meta.
          </Text>

          {transactions.length === 0 ? (
            <Text
              style={{
                color: colors.gray[500],
                fontSize: 14,
                fontFamily: fontFamily.regular,
              }}
            >
              Nenhuma transação cadastrada.
            </Text>
          ) : (
            transactions.map((item) => (
              <TransactionCard
                key={item.id}
                title={item.title}
                value={`${
                  item.type === TransactionTypes.Output ? '-' : ''
                }${formatCurrency(item.value)}`}
                type={item.type}
                onRemove={() => handleRemoveTransaction(item.id)}
              />
            ))
          )}
        </View>
      </ScrollView>

      <View
        style={{
          paddingHorizontal: 24,
          paddingTop: 12,
          paddingBottom: 24,
          borderTopWidth: 1,
          borderTopColor: colors.gray[200],
        }}
      >
        <Button
          title="Nova transação"
          onPress={() => router.navigate(`/transaction/${params.id}`)}
        />

        <View style={{ height: 12 }} />

        <Button title="Excluir meta" onPress={handleRemoveTarget} />

        <View style={{ height: 12 }} />

        <Button title="Voltar" onPress={() => router.back()} />
      </View>
    </View>
  )
}