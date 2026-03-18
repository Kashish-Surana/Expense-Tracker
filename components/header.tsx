import { Wallet } from "lucide-react"

export function Header() {
  return (
    <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Wallet className="size-5" />
          </div>
          <h1 className="text-xl font-bold text-foreground">Expense Tracker</h1>
        </div>
        <p className="hidden text-sm text-muted-foreground sm:block">
          Track your spending with ease
        </p>
      </div>
    </header>
  )
}
