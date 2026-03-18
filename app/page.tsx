"use client"

import { useState, useCallback } from "react"
import { Header } from "@/components/header"
import { ExpenseForm } from "@/components/ExpenseForm"
import { ExpenseList } from "@/components/ExpenseList"
import { ExpenseSummary } from "@/components/SummaryPanel"
import { CurrencyConverter } from "@/components/CurrencyConverter"

interface Expense {
  id: string
  name: string
  amount: number
  category: string
}

const exchangeRates: Record<string, number> = {
  USD: 1,
  INR: 83.12,
  EUR: 0.92,
  GBP: 0.79,
}

const sampleExpenses: Expense[] = [
  { id: "1", name: "Team Lunch", amount: 85.50, category: "Food" },
  { id: "2", name: "Flight to NYC", amount: 320.00, category: "Travel" },
  { id: "3", name: "Facebook Ads", amount: 150.00, category: "Marketing" },
  { id: "4", name: "Electric Bill", amount: 95.75, category: "Utilities" },
  { id: "5", name: "Office Supplies", amount: 42.30, category: "Other" },
]

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>(sampleExpenses)
  const [name, setName] = useState("")
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState("")
  const [currency, setCurrency] = useState("USD")

  const exchangeRate = exchangeRates[currency]

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      if (!name.trim() || !amount || !category) return

      const newExpense: Expense = {
        id: Date.now().toString(),
        name: name.trim(),
        amount: parseFloat(amount),
        category,
      }

      setExpenses((prev) => [newExpense, ...prev])
      setName("")
      setAmount("")
      setCategory("")
    },
    [name, amount, category]
  )

  const handleDelete = useCallback((id: string) => {
    setExpenses((prev) => prev.filter((exp) => exp.id !== id))
  }, [])

  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-8">
          <ExpenseForm
            name={name}
            amount={amount}
            category={category}
            onNameChange={setName}
            onAmountChange={setAmount}
            onCategoryChange={setCategory}
            onSubmit={handleSubmit}
          />

          <CurrencyConverter
            currency={currency}
            onCurrencyChange={setCurrency}
            total={total}
            exchangeRate={exchangeRate}
          />

          <ExpenseSummary
            expenses={expenses}
            currency={currency}
            exchangeRate={exchangeRate}
          />

          <ExpenseList
            expenses={expenses}
            onDelete={handleDelete}
            currency={currency}
            exchangeRate={exchangeRate}
          />
        </div>
      </main>
    </div>
  )
}
