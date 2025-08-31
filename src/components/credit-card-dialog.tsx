"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Plus, Edit, Trash2 } from "lucide-react"

interface CreditCard {
  id: string
  name: string
  bank: string
  lastFourDigits: string
  limit: number
  currentBalance: number
  dueDate: number
  color: string
  type: "credit" | "debit"
}

export default function CreditCardDialog() {
  const [cards, setCards] = useState<CreditCard[]>([])
  
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingCard, setEditingCard] = useState<CreditCard | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    bank: "",
    lastFourDigits: "",
    limit: "",
    currentBalance: "",
    dueDate: "",
    color: "bg-gray-500",
    type: "credit" as "credit" | "debit"
  })

  const bankOptions = [
    "Itaú", "Bradesco", "Santander", "Caixa", "Nubank", "Inter", "PicPay", "C6 Bank",
    "Banco do Brasil", "HSBC", "Sicredi", "Sicoob", "Original", "Neon"
  ]

  const colorOptions = [
    { value: "bg-red-500", label: "Vermelho" },
    { value: "bg-blue-500", label: "Azul" },
    { value: "bg-green-500", label: "Verde" },
    { value: "bg-yellow-500", label: "Amarelo" },
    { value: "bg-purple-500", label: "Roxo" },
    { value: "bg-pink-500", label: "Rosa" },
    { value: "bg-orange-500", label: "Laranja" },
    { value: "bg-gray-500", label: "Cinza" },
  ]

  const handleAddCard = () => {
    const newCard: CreditCard = {
      id: Date.now().toString(),
      name: formData.name,
      bank: formData.bank,
      lastFourDigits: formData.lastFourDigits,
      limit: formData.type === "credit" ? parseFloat(formData.limit) : 0,
      currentBalance: parseFloat(formData.currentBalance),
      dueDate: formData.type === "credit" ? parseInt(formData.dueDate) : 0,
      color: formData.color,
      type: formData.type
    }
    
    setCards([...cards, newCard])
    setFormData({ name: "", bank: "", lastFourDigits: "", limit: "", currentBalance: "", dueDate: "", color: "bg-gray-500", type: "credit" })
    setIsDialogOpen(false)
  }

  const handleEditCard = (card: CreditCard) => {
    setEditingCard(card)
    setFormData({
      name: card.name,
      bank: card.bank,
      lastFourDigits: card.lastFourDigits,
      limit: card.limit.toString(),
      currentBalance: card.currentBalance.toString(),
      dueDate: card.dueDate.toString(),
      color: card.color,
      type: card.type
    })
    setIsDialogOpen(true)
  }

  const handleUpdateCard = () => {
    if (!editingCard) return
    
    setCards(cards.map(card => 
      card.id === editingCard.id 
        ? { 
            ...card, 
            name: formData.name,
            bank: formData.bank,
            lastFourDigits: formData.lastFourDigits,
            limit: formData.type === "credit" ? parseFloat(formData.limit) : 0,
            currentBalance: parseFloat(formData.currentBalance),
            dueDate: formData.type === "credit" ? parseInt(formData.dueDate) : 0,
            color: formData.color,
            type: formData.type
          }
        : card
    ))
    
    setEditingCard(null)
    setFormData({ name: "", bank: "", lastFourDigits: "", limit: "", currentBalance: "", dueDate: "", color: "bg-gray-500", type: "credit" })
    setIsDialogOpen(false)
  }

  const handleDeleteCard = (id: string) => {
    setCards(cards.filter(card => card.id !== id))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingCard) {
      handleUpdateCard()
    } else {
      handleAddCard()
    }
  }

  const getAvailableLimit = (card: CreditCard) => {
    if (card.type === "debit") return card.currentBalance
    return card.limit - card.currentBalance
  }

  const getUsagePercentage = (card: CreditCard) => {
    if (card.type === "debit") return 0
    return (card.currentBalance / card.limit) * 100
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5" />
          Cartões
        </CardTitle>
        <CardDescription>
          Gerencie seus cartões de crédito e débito
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="w-full" onClick={() => {
              setEditingCard(null)
              setFormData({ name: "", bank: "", lastFourDigits: "", limit: "", currentBalance: "", dueDate: "", color: "bg-gray-500", type: "credit" })
            }}>
              <Plus className="h-4 w-4 mr-2" />
              Adicionar Cartão
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>
                {editingCard ? "Editar Cartão" : "Adicionar Cartão"}
              </DialogTitle>
              <DialogDescription>
                {editingCard ? "Edite as informações do cartão" : "Adicione um novo cartão"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome do Cartão</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: Cartão Principal"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bank">Banco</Label>
                <Select value={formData.bank} onValueChange={(value) => setFormData({ ...formData, bank: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o banco" />
                  </SelectTrigger>
                  <SelectContent>
                    {bankOptions.map((bank) => (
                      <SelectItem key={bank} value={bank}>
                        {bank}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastFourDigits">Últimos 4 dígitos</Label>
                <Input
                  id="lastFourDigits"
                  value={formData.lastFourDigits}
                  onChange={(e) => setFormData({ ...formData, lastFourDigits: e.target.value })}
                  placeholder="1234"
                  maxLength={4}
                  pattern="[0-9]{4}"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Tipo</Label>
                <Select value={formData.type} onValueChange={(value: "credit" | "debit") => setFormData({ ...formData, type: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="credit">Crédito</SelectItem>
                    <SelectItem value="debit">Débito</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {formData.type === "credit" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="limit">Limite</Label>
                    <Input
                      id="limit"
                      type="number"
                      step="0.01"
                      value={formData.limit}
                      onChange={(e) => setFormData({ ...formData, limit: e.target.value })}
                      placeholder="5000,00"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dueDate">Dia do Vencimento</Label>
                    <Input
                      id="dueDate"
                      type="number"
                      min="1"
                      max="31"
                      value={formData.dueDate}
                      onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                      placeholder="10"
                      required
                    />
                  </div>
                </>
              )}
              <div className="space-y-2">
                <Label htmlFor="currentBalance">Saldo Atual</Label>
                <Input
                  id="currentBalance"
                  type="number"
                  step="0.01"
                  value={formData.currentBalance}
                  onChange={(e) => setFormData({ ...formData, currentBalance: e.target.value })}
                  placeholder="0,00"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="color">Cor</Label>
                <Select value={formData.color} onValueChange={(value) => setFormData({ ...formData, color: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione a cor" />
                  </SelectTrigger>
                  <SelectContent>
                    {colorOptions.map((color) => (
                      <SelectItem key={color.value} value={color.value}>
                        <div className="flex items-center space-x-2">
                          <div className={`w-4 h-4 ${color.value} rounded`}></div>
                          <span>{color.label}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button type="submit">
                  {editingCard ? "Atualizar" : "Adicionar"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>

        <div className="space-y-2">
          {cards.map((card) => (
            <div key={card.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-6 ${card.color} rounded flex items-center justify-center`}>
                  <CreditCard className="h-4 w-4 text-white" />
                </div>
                <div>
                  <p className="font-medium">{card.name}</p>
                  <div className="flex items-center space-x-2">
                    <Badge variant={card.type === "credit" ? "default" : "secondary"}>
                      {card.type === "credit" ? "Crédito" : "Débito"}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {card.bank} • ****{card.lastFourDigits}
                    </span>
                    {card.type === "credit" && (
                      <span className="text-sm text-muted-foreground">
                        Vencimento: {card.dueDate}
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {card.type === "credit" ? (
                      <>
                        <span>Limite: R$ {card.limit.toFixed(2)}</span>
                        <span className="mx-2">•</span>
                        <span>Disponível: R$ {getAvailableLimit(card).toFixed(2)}</span>
                        <span className="mx-2">•</span>
                        <span>Utilizado: {getUsagePercentage(card).toFixed(1)}%</span>
                      </>
                    ) : (
                      <span>Saldo: R$ {card.currentBalance.toFixed(2)}</span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleEditCard(card)}
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDeleteCard(card.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}