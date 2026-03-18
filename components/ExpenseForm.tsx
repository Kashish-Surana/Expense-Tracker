"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus } from "lucide-react"

interface ExpenseFormProps {
  name: string
  amount: string
  category: string
  onNameChange: (value: string) => void
  onAmountChange: (value: string) => void
  onCategoryChange: (value: string) => void
  onSubmit: (e: React.FormEvent) => void
}

const categories = ["Food", "Travel", "Marketing", "Utilities", "Other"]

export function ExpenseForm({
  name,
  amount,
  category,
  onNameChange,
  onAmountChange,
  onCategoryChange,
  onSubmit,
}: ExpenseFormProps) {
  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold">Add New Expense</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="expense-name" className="text-sm font-medium text-muted-foreground">
                Expense Name
              </label>
              <Input
                id="expense-name"
                placeholder="e.g., Coffee"
                value={name}
                onChange={(e) => onNameChange(e.target.value)}
                className="h-11"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="expense-amount" className="text-sm font-medium text-muted-foreground">
                Amount
              </label>
              <Input
                id="expense-amount"
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => onAmountChange(e.target.value)}
                min="0"
                step="0.01"
                className="h-11"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-muted-foreground">
                Category
              </label>
              <Select value={category} onValueChange={onCategoryChange}>
                <SelectTrigger className="h-11 w-full">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-muted-foreground opacity-0 hidden sm:block">
                Action
              </label>
              <Button type="submit" className="h-11 gap-2">
                <Plus className="size-4" />
                Add Expense
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
