"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Trash2, Utensils, Plane, Megaphone, Zap, MoreHorizontal } from "lucide-react"

interface Expense {
  id: string
  name: string
  amount: number
  category: string
}

interface ExpenseCardProps {
  expense: Expense
  onDelete: (id: string) => void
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
  Food: "bg-chart-1/10 text-chart-1",
  Travel: "bg-chart-2/10 text-chart-2",
  Marketing: "bg-chart-3/10 text-chart-3",
  Utilities: "bg-chart-4/10 text-chart-4",
  Other: "bg-chart-5/10 text-chart-5",
}

export function ExpenseCard({ expense, onDelete, currency, exchangeRate }: ExpenseCardProps) {
  const convertedAmount = (expense.amount * exchangeRate).toFixed(2)
  const currencySymbols: Record<string, string> = {
    USD: "$",
    INR: "₹",
    EUR: "€",
    GBP: "£",
  }

  return (
    <Card className="group border-0 shadow-md transition-all hover:shadow-lg">
      <CardContent className="flex items-center justify-between p-4">
        <div className="flex items-center gap-4">
          <div className={`flex size-10 items-center justify-center rounded-lg ${categoryColors[expense.category]}`}>
            {categoryIcons[expense.category]}
          </div>
          <div className="flex flex-col">
            <span className="font-medium text-foreground">{expense.name}</span>
            <span className="text-sm text-muted-foreground">{expense.category}</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-lg font-semibold text-foreground">
            {currencySymbols[currency]}{convertedAmount}
          </span>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => onDelete(expense.id)}
            className="opacity-0 transition-opacity group-hover:opacity-100 text-destructive hover:text-destructive hover:bg-destructive/10"
            aria-label={`Delete ${expense.name}`}
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
