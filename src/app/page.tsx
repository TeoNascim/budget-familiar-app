"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import FamilyMemberDialog from "@/components/family-member-dialog"
import CategoryDialog from "@/components/category-dialog"
import CreditCardDialog from "@/components/credit-card-dialog"
import PeriodSelector from "@/components/period-selector"
import AddTransactionDialog from "@/components/add-transaction-dialog"
import AnnualSummary from "@/components/annual-summary"

export default function Home() {
  const router = useRouter()
  const [selectedYear, setSelectedYear] = useState(2025)
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1)
  const [transactions, setTransactions] = useState<any[]>([])

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn")
    if (!isLoggedIn) {
      router.push("/login")
    }
  }, [router])

  // Se não estiver logado, não renderiza o conteúdo
  const isLoggedIn = typeof window !== 'undefined' ? localStorage.getItem("isLoggedIn") : null
  if (!isLoggedIn) {
    return null
  }

  const handlePeriodChange = (year: number, month: number) => {
    setSelectedYear(year)
    setSelectedMonth(month)
  }

  const handleTransactionAdded = () => {
    // Aqui você pode atualizar a lista de transações
    console.log("Transação adicionada")
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="text-center space-y-2 flex-1">
            <h1 className="text-3xl font-bold tracking-tight">Budget Familiar</h1>
            <p className="text-muted-foreground">Gerencie as finanças da sua família de forma simples e eficiente</p>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => {
                localStorage.removeItem("isLoggedIn")
                router.push("/login")
              }}
              className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-md transition-colors"
            >
              Sair
            </button>
          </div>
        </div>

        {/* Period Selector */}
        <PeriodSelector 
          selectedYear={selectedYear}
          selectedMonth={selectedMonth}
          onPeriodChange={handlePeriodChange}
        />
        
        {/* Financial Summary Cards */}
        <div className="space-y-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Receita Total</CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="h-4 w-4 text-muted-foreground"
                >
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">R$ 0,00</div>
                <p className="text-xs text-muted-foreground">
                  Adicione suas receitas para {selectedMonth}/{selectedYear}
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Despesas</CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="h-4 w-4 text-muted-foreground"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">R$ 0,00</div>
                <p className="text-xs text-muted-foreground">
                  Adicione suas despesas para {selectedMonth}/{selectedYear}
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Saldo</CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="h-4 w-4 text-muted-foreground"
                >
                  <rect width="20" height="14" x="2" y="5" rx="2" />
                  <path d="M2 10h20" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">R$ 0,00</div>
                <p className="text-xs text-muted-foreground">
                  Saldo do período {selectedMonth}/{selectedYear}
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Economias</CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="h-4 w-4 text-muted-foreground"
                >
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">R$ 0,00</div>
                <p className="text-xs text-muted-foreground">
                  Economias em {selectedMonth}/{selectedYear}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
        
        {/* Management Section */}
        <div className="space-y-2">
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            <FamilyMemberDialog />
            <CategoryDialog />
            <CreditCardDialog />
            <Card>
              <CardHeader>
                <CardTitle>Relatórios</CardTitle>
                <CardDescription>
                  Visualize relatórios detalhados das finanças
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col space-y-2">
                  <button className="w-full p-2 text-left hover:bg-gray-100 rounded">
                    Relatório Mensal
                  </button>
                  <button className="w-full p-2 text-left hover:bg-gray-100 rounded">
                    Relatório por Categoria
                  </button>
                  <button className="w-full p-2 text-left hover:bg-gray-100 rounded">
                    Relatório por Membro
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        
        {/* Transactions Section */}
        <div className="space-y-4">
          <Card>
            <CardContent>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <CardTitle className="text-lg">Transações</CardTitle>
                  <CardDescription>
                    Gerencie todas as transações financeiras da família para {selectedMonth}/{selectedYear}
                  </CardDescription>
                </div>
                <AddTransactionDialog 
                  selectedYear={selectedYear}
                  selectedMonth={selectedMonth}
                  onTransactionAdded={handleTransactionAdded}
                />
              </div>
              <Tabs defaultValue="all" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="all">Todas</TabsTrigger>
                  <TabsTrigger value="income">Receitas</TabsTrigger>
                  <TabsTrigger value="expense">Despesas</TabsTrigger>
                  <TabsTrigger value="transfer">Transferências</TabsTrigger>
                </TabsList>
                
                <TabsContent value="all" className="space-y-4">
                  <div className="space-y-4">
                    {/* Lista de transações */}
                    <div className="space-y-2">
                      <div className="text-center py-8 text-muted-foreground">
                        Nenhuma transação encontrada para {selectedMonth}/{selectedYear}. 
                        Adicione sua primeira transação para começar!
                      </div>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="income" className="space-y-4">
                  <div className="text-center py-8 text-muted-foreground">
                    Nenhuma receita encontrada para {selectedMonth}/{selectedYear}
                  </div>
                </TabsContent>
                
                <TabsContent value="expense" className="space-y-4">
                  <div className="text-center py-8 text-muted-foreground">
                    Nenhuma despesa encontrada para {selectedMonth}/{selectedYear}
                  </div>
                </TabsContent>
                
                <TabsContent value="transfer" className="space-y-4">
                  <div className="text-center py-8 text-muted-foreground">
                    Nenhuma transferência encontrada para {selectedMonth}/{selectedYear}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Annual Summary */}
        <AnnualSummary 
          selectedYear={selectedYear}
          onMonthSelect={setSelectedMonth}
          currentMonth={selectedMonth}
        />
      </div>
    </div>
  )
}