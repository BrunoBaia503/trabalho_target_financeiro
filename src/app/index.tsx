import { Button } from '@/components/Button'
import { HomeHeader } from '@/components/HomeHeader'
import { TargetCard } from '@/components/TargetCard'
import { useTargets } from '@/contexts/TargetsContext'
import { colors } from '@/theme/colors'
import { fontFamily } from '@/theme/font-family'
import { router } from 'expo-router'
import { Dimensions, ScrollView, Text, View } from 'react-native'
import { Card, Text as PaperText } from 'react-native-paper'

export default function Index() {
  const { width } = Dimensions.get('window')
  const isSmallScreen = width < 380

  const {
    targets,
    totalBalance,
    totalInput,
    totalOutput,
    getCurrentAmountByTargetId,
    getPercentageByTargetId,
    formatCurrency,
  } = useTargets()

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <HomeHeader
        total={formatCurrency(totalBalance)}
        input={formatCurrency(totalInput)}
        output={`-${formatCurrency(totalOutput)}`}
      />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: isSmallScreen ? 16 : 24,
          paddingTop: isSmallScreen ? 16 : 24,
          paddingBottom: 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        <Text
          style={{
            color: colors.black,
            fontSize: isSmallScreen ? 16 : 18,
            fontFamily: fontFamily.bold,
            marginBottom: 16,
          }}
        >
          Metas
        </Text>

        {targets.length === 0 ? (
          <Card
            style={{
              width: '100%',
              padding: 8,
              borderRadius: 12,
              backgroundColor: colors.gray[100],
            }}
          >
            <Card.Content>
              <PaperText
                style={{
                  color: colors.gray[500],
                  fontSize: 14,
                  fontFamily: fontFamily.regular,
                  textAlign: 'center',
                }}
              >
                Nenhuma meta cadastrada ainda. Toque em “Nova meta” para
                começar.
              </PaperText>
            </Card.Content>
          </Card>
        ) : (
          targets.map((item) => {
            const currentAmount = getCurrentAmountByTargetId(item.id)
            const percentage = getPercentageByTargetId(item.id)

            return (
              <TargetCard
                key={item.id}
                name={item.name}
                current={formatCurrency(currentAmount)}
                target={formatCurrency(item.amount)}
                percentage={percentage}
                onPress={() => router.navigate(`/in-progress/${item.id}`)}
              />
            )
          })
        )}
      </ScrollView>

      <View
        style={{
          paddingHorizontal: isSmallScreen ? 16 : 24,
          paddingTop: 12,
          paddingBottom: 24,
          borderTopWidth: 1,
          borderTopColor: colors.gray[200],
        }}
      >
        <Button title="Nova meta" onPress={() => router.navigate('/target')} />
      </View>
    </View>
  )
}