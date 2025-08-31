"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react"

interface PeriodSelectorProps {
  selectedYear: number
  selectedMonth: number
  onPeriodChange: (year: number, month: number) => void
}

export default function PeriodSelector({ selectedYear, selectedMonth, onPeriodChange }: PeriodSelectorProps) {
  const years = [2024, 2025, 2026, 2027, 2028]
  const months = [
    { value: 1, label: "Janeiro" },
    { value: 2, label: "Fevereiro" },
    { value: 3, label: "Março" },
    { value: 4, label: "Abril" },
    { value: 5, label: "Maio" },
    { value: 6, label: "Junho" },
    { value: 7, label: "Julho" },
    { value: 8, label: "Agosto" },
    { value: 9, label: "Setembro" },
    { value: 10, label: "Outubro" },
    { value: 11, label: "Novembro" },
    { value: 12, label: "Dezembro" }
  ]

  const handlePreviousMonth = () => {
    if (selectedMonth === 1) {
      onPeriodChange(selectedYear - 1, 12)
    } else {
      onPeriodChange(selectedYear, selectedMonth - 1)
    }
  }

  const handleNextMonth = () => {
    if (selectedMonth === 12) {
      onPeriodChange(selectedYear + 1, 1)
    } else {
      onPeriodChange(selectedYear, selectedMonth + 1)
    }
  }

  const handleYearChange = (year: string) => {
    onPeriodChange(parseInt(year), selectedMonth)
  }

  const handleMonthChange = (month: string) => {
    onPeriodChange(selectedYear, parseInt(month))
  }

  const getCurrentMonthName = () => {
    const month = months.find(m => m.value === selectedMonth)
    return month ? month.label : ""
  }

  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm border">
      <div className="flex items-center space-x-2">
        <Calendar className="h-5 w-5 text-gray-500" />
        <span className="font-medium">Período:</span>
      </div>
      
      <div className="flex items-center space-x-2">
        <Button variant="outline" size="sm" onClick={handlePreviousMonth}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        
        <div className="flex items-center space-x-2">
          <Select value={selectedMonth.toString()} onValueChange={handleMonthChange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {months.map((month) => (
                <SelectItem key={month.value} value={month.value.toString()}>
                  {month.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select value={selectedYear.toString()} onValueChange={handleYearChange}>
            <SelectTrigger className="w-24">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {years.map((year) => (
                <SelectItem key={year} value={year.toString()}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <Button variant="outline" size="sm" onClick={handleNextMonth}>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
      
      <div className="text-sm text-gray-500">
        {getCurrentMonthName()} de {selectedYear}
      </div>
    </div>
  )
}