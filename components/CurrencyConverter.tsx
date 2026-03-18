"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ArrowRightLeft } from "lucide-react"

interface CurrencyConverterProps {
  currency: string
  onCurrencyChange: (value: string) => void
  total: number
  exchangeRate: number
}

const currencies = [
  { code: "USD", name: "US Dollar", symbol: "$" },
  { code: "INR", name: "Indian Rupee", symbol: "₹" },
  { code: "EUR", name: "Euro", symbol: "€" },
  { code: "GBP", name: "British Pound", symbol: "£" },
]

export function CurrencyConverter({
  currency,
  onCurrencyChange,
  total,
  exchangeRate,
}: CurrencyConverterProps) {
  const convertedTotal = (total * exchangeRate).toFixed(2)
  const currencyData = currencies.find((c) => c.code === currency)

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg font-semibold">
          <ArrowRightLeft className="size-5 text-primary" />
          Currency Converter
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-muted-foreground">
              Display Currency
            </label>
            <Select value={currency} onValueChange={onCurrencyChange}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {currencies.map((curr) => (
                  <SelectItem key={curr.code} value={curr.code}>
                    <span className="flex items-center gap-2">
                      <span className="font-medium">{curr.symbol}</span>
                      <span>{curr.name}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-1 sm:text-right">
            <span className="text-sm text-muted-foreground">Converted Total</span>
            <span className="text-2xl font-bold text-foreground">
              {currencyData?.symbol}{convertedTotal}
            </span>
            {currency !== "USD" && (
              <span className="text-xs text-muted-foreground">
                1 USD = {exchangeRate.toFixed(2)} {currency}
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
