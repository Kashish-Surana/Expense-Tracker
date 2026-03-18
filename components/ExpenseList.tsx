"use client"

import { ExpenseCard } from "@/components/expense-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Empty } from "@/components/ui/empty"
import { Receipt } from "lucide-react"

interface Expense {
  id: string
  name: string
  amount: number
  category: string
}

interface ExpenseListProps {
  expenses: Expense[]
  onDelete: (id: string) => void
  currency: string
  exchangeRate: number
}

export function ExpenseList({ expenses, onDelete, currency, exchangeRate }: ExpenseListProps) {
  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold">Recent Expenses</CardTitle>
      </CardHeader>
      <CardContent>
        {expenses.length === 0 ? (
          <Empty className="py-8">
            <Empty.Icon>
              <Receipt className="size-10 text-muted-foreground/50" />
            </Empty.Icon>
            <Empty.Title>No expenses yet</Empty.Title>
            <Empty.Description>
              Add your first expense to start tracking your spending.
            </Empty.Description>
          </Empty>
        ) : (
          <div className="flex flex-col gap-3">
            {expenses.map((expense) => (
              <ExpenseCard
                key={expense.id}
                expense={expense}
                onDelete={onDelete}
                currency={currency}
                exchangeRate={exchangeRate}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
