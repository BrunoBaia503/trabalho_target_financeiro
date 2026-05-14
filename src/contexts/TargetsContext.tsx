import { useSQLiteContext } from 'expo-sqlite'
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

import { TransactionTypes } from '@/types/TransactionTypes'

export type Transaction = {
  id: string
  targetId: string
  title: string
  value: number
  type: TransactionTypes
}

export type Target = {
  id: string
  name: string
  amount: number
}

type TargetsContextData = {
  targets: Target[]
  transactions: Transaction[]
  totalBalance: number
  totalInput: number
  totalOutput: number
  addTarget: (name: string, amount: number) => void
  addTransaction: (
    targetId: string,
    title: string,
    value: number,
    type: TransactionTypes
  ) => void
  removeTarget: (targetId: string) => void
  removeTransaction: (transactionId: string) => void
  getTargetById: (id: string) => Target | undefined
  getTransactionsByTargetId: (targetId: string) => Transaction[]
  getCurrentAmountByTargetId: (targetId: string) => number
  getPercentageByTargetId: (targetId: string) => number
  formatCurrency: (value: number) => string
}

type Props = {
  children: ReactNode
}

type TargetDatabase = {
  id: number
  name: string
  amount: number
}

type TransactionDatabase = {
  id: number
  target_id: number
  title: string
  value: number
  type: TransactionTypes
}

const TargetsContext = createContext({} as TargetsContextData)

export function TargetsProvider({ children }: Props) {
  const db = useSQLiteContext()

  const [targets, setTargets] = useState<Target[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  function formatCurrency(value: number) {
    return value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    })
  }

  async function seedInitialData() {
    const targetsCount = await db.getFirstAsync<{ total: number }>(
      'SELECT COUNT(*) AS total FROM targets'
    )

    if (targetsCount?.total && targetsCount.total > 0) {
      return
    }

    const appleWatch = await db.runAsync(
      'INSERT INTO targets (name, amount) VALUES (?, ?)',
      ['Apple Watch', 1790]
    )

    const cadeira = await db.runAsync(
      'INSERT INTO targets (name, amount) VALUES (?, ?)',
      ['Comprar uma cadeira ergonômica', 1200]
    )

    const viagem = await db.runAsync(
      'INSERT INTO targets (name, amount) VALUES (?, ?)',
      ['Fazer uma viagem para o Rio de Janeiro', 10000]
    )

    await db.runAsync(
      'INSERT INTO transactions (target_id, title, value, type) VALUES (?, ?, ?, ?)',
      [
        appleWatch.lastInsertRowId,
        'Guardado',
        580,
        TransactionTypes.Input,
      ]
    )

    await db.runAsync(
      'INSERT INTO transactions (target_id, title, value, type) VALUES (?, ?, ?, ?)',
      [
        cadeira.lastInsertRowId,
        'Guardado',
        900,
        TransactionTypes.Input,
      ]
    )

    await db.runAsync(
      'INSERT INTO transactions (target_id, title, value, type) VALUES (?, ?, ?, ?)',
      [
        viagem.lastInsertRowId,
        'Guardado',
        11,
        TransactionTypes.Input,
      ]
    )

    await db.runAsync(
      'INSERT INTO transactions (target_id, title, value, type) VALUES (?, ?, ?, ?)',
      [
        appleWatch.lastInsertRowId,
        'Resgatado',
        20,
        TransactionTypes.Output,
      ]
    )
  }

  async function loadData() {
    try {
      await seedInitialData()

      const targetsResponse = await db.getAllAsync<TargetDatabase>(
        'SELECT id, name, amount FROM targets ORDER BY id DESC'
      )

      const transactionsResponse = await db.getAllAsync<TransactionDatabase>(
        'SELECT id, target_id, title, value, type FROM transactions ORDER BY id DESC'
      )

      const formattedTargets: Target[] = targetsResponse.map((item) => ({
        id: String(item.id),
        name: item.name,
        amount: item.amount,
      }))

      const formattedTransactions: Transaction[] = transactionsResponse.map(
        (item) => ({
          id: String(item.id),
          targetId: String(item.target_id),
          title: item.title,
          value: item.value,
          type: item.type,
        })
      )

      setTargets(formattedTargets)
      setTransactions(formattedTransactions)
    } catch (error) {
      console.log(error)
      alert('Não foi possível carregar os dados do SQLite.')
    } finally {
      setIsLoaded(true)
    }
  }

  async function addTarget(name: string, amount: number) {
    try {
      await db.runAsync(
        'INSERT INTO targets (name, amount) VALUES (?, ?)',
        [name, amount]
      )

      await loadData()
    } catch (error) {
      console.log(error)
      alert('Não foi possível cadastrar a meta.')
    }
  }

  async function addTransaction(
    targetId: string,
    title: string,
    value: number,
    type: TransactionTypes
  ) {
    try {
      await db.runAsync(
        'INSERT INTO transactions (target_id, title, value, type) VALUES (?, ?, ?, ?)',
        [Number(targetId), title, value, type]
      )

      await loadData()
    } catch (error) {
      console.log(error)
      alert('Não foi possível cadastrar a transação.')
    }
  }

  async function removeTarget(targetId: string) {
    try {
      await db.runAsync('DELETE FROM targets WHERE id = ?', [
        Number(targetId),
      ])

      await loadData()
    } catch (error) {
      console.log(error)
      alert('Não foi possível remover a meta.')
    }
  }

  async function removeTransaction(transactionId: string) {
    try {
      await db.runAsync('DELETE FROM transactions WHERE id = ?', [
        Number(transactionId),
      ])

      await loadData()
    } catch (error) {
      console.log(error)
      alert('Não foi possível remover a transação.')
    }
  }

  function getTargetById(id: string) {
    return targets.find((target) => target.id === id)
  }

  function getTransactionsByTargetId(targetId: string) {
    return transactions.filter(
      (transaction) => transaction.targetId === targetId
    )
  }

  function getCurrentAmountByTargetId(targetId: string) {
    const targetTransactions = getTransactionsByTargetId(targetId)

    return targetTransactions.reduce((total, transaction) => {
      if (transaction.type === TransactionTypes.Input) {
        return total + transaction.value
      }

      return total - transaction.value
    }, 0)
  }

  function getPercentageByTargetId(targetId: string) {
    const target = getTargetById(targetId)

    if (!target) {
      return 0
    }

    const currentAmount = getCurrentAmountByTargetId(targetId)
    const percentage = (currentAmount / target.amount) * 100

    return Math.max(0, Math.min(Math.round(percentage), 100))
  }

  const totalInput = useMemo(() => {
    return transactions.reduce((total, transaction) => {
      if (transaction.type === TransactionTypes.Input) {
        return total + transaction.value
      }

      return total
    }, 0)
  }, [transactions])

  const totalOutput = useMemo(() => {
    return transactions.reduce((total, transaction) => {
      if (transaction.type === TransactionTypes.Output) {
        return total + transaction.value
      }

      return total
    }, 0)
  }, [transactions])

  const totalBalance = totalInput - totalOutput

  useEffect(() => {
    loadData()
  }, [])

  if (!isLoaded) {
    return null
  }

  return (
    <TargetsContext.Provider
      value={{
        targets,
        transactions,
        totalBalance,
        totalInput,
        totalOutput,
        addTarget,
        addTransaction,
        removeTarget,
        removeTransaction,
        getTargetById,
        getTransactionsByTargetId,
        getCurrentAmountByTargetId,
        getPercentageByTargetId,
        formatCurrency,
      }}
    >
      {children}
    </TargetsContext.Provider>
  )
}

export function useTargets() {
  return useContext(TargetsContext)
}