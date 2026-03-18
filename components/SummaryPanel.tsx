"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Utensils, Plane, Megaphone, Zap, MoreHorizontal, TrendingUp } from "lucide-react"

interface Expense {
  id: string
  name: string
  amount: number
  category: string
}

interface ExpenseSummaryProps {
  expenses: Expense[]
  currency: string
  exchangeRate: number
}

const categoryIcons: Record<string, React.ReactNode> = {
  Food: <Utensils className="size-4" />,
  Travel: <Plane className="size-4" />,
  Marketing: <Megaphone className="size-4" />,
  Utilities: <Zap className="size-4" />,
  Other: <MoreHorizontal className="size-4" />,
}

const categoryColors: Record<string, string> = {
  Food: "bg-chart-1",
  Travel: "bg-chart-2",
  Marketing: "bg-chart-3",
  Utilities: "bg-chart-4",
  Other: "bg-chart-5",
}

const categoryTextColors: Record<string, string> = {
  Food: "text-chart-1",
  Travel: "text-chart-2",
  Marketing: "text-chart-3",
  Utilities: "text-chart-4",
  Other: "text-chart-5",
}

export function ExpenseSummary({ expenses, currency, exchangeRate }: ExpenseSummaryProps) {
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0)
  const convertedTotal = (total * exchangeRate).toFixed(2)

  const currencySymbols: Record<string, string> = {
    USD: "$",
    INR: "₹",
    EUR: "€",
    GBP: "£",
  }

  const categoryBreakdown = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount
    return acc
  }, {} as Record<string, number>)

  const categories = ["Food", "Travel", "Marketing", "Utilities", "Other"]

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card className="border-0 shadow-lg">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg font-semibold">
            <TrendingUp className="size-5 text-primary" />
            Total Expenses
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-1">
            <span className="text-4xl font-bold text-foreground">
              {currencySymbols[currency]}{convertedTotal}
            </span>
            <span className="text-sm text-muted-foreground">
              {expenses.length} expense{expenses.length !== 1 ? "s" : ""} recorded
            </span>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-lg">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold">Category Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-3">
            {categories.map((category) => {
              const amount = categoryBreakdown[category] || 0
              const convertedAmount = (amount * exchangeRate).toFixed(2)
              const percentage = total > 0 ? (amount / total) * 100 : 0

              return (
                <div key={category} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={categoryTextColors[category]}>
                        {categoryIcons[category]}
                      </span>
                      <span className="text-sm font-medium text-foreground">{category}</span>
                    </div>
                    <span className="text-sm font-semibold text-foreground">
                      {currencySymbols[currency]}{convertedAmount}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${categoryColors[category]}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
