"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, TrendingUp, TrendingDown, DollarSign, PiggyBank } from "lucide-react"

interface AnnualSummaryProps {
  selectedYear: number
  onMonthSelect: (month: number) => void
  currentMonth: number
}

interface MonthData {
  month: number
  monthName: string
  income: number
  expenses: number
  balance: number
  savings: number
}

export default function AnnualSummary({ selectedYear, onMonthSelect, currentMonth }: AnnualSummaryProps) {
  const months = [
    { number: 1, name: "Janeiro" },
    { number: 2, name: "Fevereiro" },
    { number: 3, name: "Março" },
    { number: 4, name: "Abril" },
    { number: 5, name: "Maio" },
    { number: 6, name: "Junho" },
    { number: 7, name: "Julho" },
    { number: 8, name: "Agosto" },
    { number: 9, name: "Setembro" },
    { number: 10, name: "Outubro" },
    { number: 11, name: "Novembro" },
    { number: 12, name: "Dezembro" }
  ]

  // Dados mockados para demonstração - na prática viriam do banco de dados
  const [monthlyData, setMonthlyData] = useState<MonthData[]>(
    months.map(month => ({
      month: month.number,
      monthName: month.name,
      income: 0,
      expenses: 0,
      balance: 0,
      savings: 0
    }))
  )

  const yearlyTotals = monthlyData.reduce((acc, month) => ({
    income: acc.income + month.income,
    expenses: acc.expenses + month.expenses,
    balance: acc.balance + month.balance,
    savings: acc.savings + month.savings
  }), { income: 0, expenses: 0, balance: 0, savings: 0 })

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value)
  }

  const getMonthStatus = (month: MonthData) => {
    if (month.balance > 0) return "positive"
    if (month.balance < 0) return "negative"
    return "neutral"
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Resumo Anual - {selectedYear}
        </CardTitle>
        <CardDescription>
          Visão geral de todos os meses do ano. Clique em um mês para ver detalhes.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Cards de Totais Anuais */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-600 font-medium">Receita Total</p>
                  <p className="text-2xl font-bold text-green-700">
                    {formatCurrency(yearlyTotals.income)}
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-red-50 border-red-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-red-600 font-medium">Despesas Totais</p>
                  <p className="text-2xl font-bold text-red-700">
                    {formatCurrency(yearlyTotals.expenses)}
                  </p>
                </div>
                <TrendingDown className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-600 font-medium">Saldo Anual</p>
                  <p className="text-2xl font-bold text-blue-700">
                    {formatCurrency(yearlyTotals.balance)}
                  </p>
                </div>
                <DollarSign className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-purple-50 border-purple-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-purple-600 font-medium">Economias</p>
                  <p className="text-2xl font-bold text-purple-700">
                    {formatCurrency(yearlyTotals.savings)}
                  </p>
                </div>
                <PiggyBank className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Grid de Meses */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {monthlyData.map((monthData) => (
            <Card 
              key={monthData.month}
              className={`cursor-pointer transition-all hover:shadow-md ${
                monthData.month === currentMonth 
                  ? 'ring-2 ring-blue-500 bg-blue-50' 
                  : getMonthStatus(monthData) === 'positive' 
                    ? 'bg-green-50 border-green-200' 
                    : getMonthStatus(monthData) === 'negative' 
                      ? 'bg-red-50 border-red-200' 
                      : 'bg-gray-50'
              }`}
              onClick={() => onMonthSelect(monthData.month)}
            >
              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-lg">
                      {monthData.monthName}
                    </h3>
                    {monthData.month === currentMonth && (
                      <span className="px-2 py-1 text-xs bg-blue-500 text-white rounded-full">
                        Atual
                      </span>
                    )}
                  </div>
                  
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-green-600">Receitas:</span>
                      <span className="font-medium">{formatCurrency(monthData.income)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-red-600">Despesas:</span>
                      <span className="font-medium">{formatCurrency(monthData.expenses)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-1">
                      <span className="font-medium">Saldo:</span>
                      <span className={`font-bold ${
                        monthData.balance >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {formatCurrency(monthData.balance)}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Legenda */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-50 border border-green-200 rounded"></div>
            <span>Saldo positivo</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-50 border border-red-200 rounded"></div>
            <span>Saldo negativo</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gray-50 border border-gray-200 rounded"></div>
            <span>Sem dados</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-50 border border-blue-500 rounded"></div>
            <span>Mês atual</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}