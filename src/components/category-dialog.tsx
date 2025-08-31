"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { FolderOpen, Plus, Edit, Trash2 } from "lucide-react"

interface Category {
  id: string
  name: string
  type: "income" | "expense"
  color: string
  icon: string
  budget?: number
}

export default function CategoryDialog() {
  const [categories, setCategories] = useState<Category[]>([])
  
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    type: "expense" as "income" | "expense",
    color: "bg-gray-500",
    icon: "📝",
    budget: ""
  })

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

  const iconOptions = [
    "🍔", "🚗", "💡", "🏠", "🏥", "🎓", "🎮", "✈️", "🛒", "🎬",
    "💰", "📈", "💎", "🏦", "💼", "🎯", "🎪", "🎨", "🎭", "🎸"
  ]

  const handleAddCategory = () => {
    const newCategory: Category = {
      id: Date.now().toString(),
      name: formData.name,
      type: formData.type,
      color: formData.color,
      icon: formData.icon,
      budget: formData.budget ? parseFloat(formData.budget) : undefined
    }
    
    setCategories([...categories, newCategory])
    setFormData({ name: "", type: "expense", color: "bg-gray-500", icon: "📝", budget: "" })
    setIsDialogOpen(false)
  }

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category)
    setFormData({
      name: category.name,
      type: category.type,
      color: category.color,
      icon: category.icon,
      budget: category.budget?.toString() || ""
    })
    setIsDialogOpen(true)
  }

  const handleUpdateCategory = () => {
    if (!editingCategory) return
    
    setCategories(categories.map(category => 
      category.id === editingCategory.id 
        ? { 
            ...category, 
            name: formData.name,
            type: formData.type,
            color: formData.color,
            icon: formData.icon,
            budget: formData.budget ? parseFloat(formData.budget) : undefined
          }
        : category
    ))
    
    setEditingCategory(null)
    setFormData({ name: "", type: "expense", color: "bg-gray-500", icon: "📝", budget: "" })
    setIsDialogOpen(false)
  }

  const handleDeleteCategory = (id: string) => {
    setCategories(categories.filter(category => category.id !== id))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingCategory) {
      handleUpdateCategory()
    } else {
      handleAddCategory()
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FolderOpen className="h-5 w-5" />
          Categorias
        </CardTitle>
        <CardDescription>
          Gerencie as categorias de receitas e despesas
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="w-full" onClick={() => {
              setEditingCategory(null)
              setFormData({ name: "", type: "expense", color: "bg-gray-500", icon: "📝", budget: "" })
            }}>
              <Plus className="h-4 w-4 mr-2" />
              Adicionar Categoria
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>
                {editingCategory ? "Editar Categoria" : "Adicionar Categoria"}
              </DialogTitle>
              <DialogDescription>
                {editingCategory ? "Edite as informações da categoria" : "Adicione uma nova categoria"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Nome da categoria"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Tipo</Label>
                <Select value={formData.type} onValueChange={(value: "income" | "expense") => setFormData({ ...formData, type: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="income">Receita</SelectItem>
                    <SelectItem value="expense">Despesa</SelectItem>
                  </SelectContent>
                </Select>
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
              <div className="space-y-2">
                <Label htmlFor="icon">Ícone</Label>
                <Select value={formData.icon} onValueChange={(value) => setFormData({ ...formData, icon: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o ícone" />
                  </SelectTrigger>
                  <SelectContent>
                    {iconOptions.map((icon) => (
                      <SelectItem key={icon} value={icon}>
                        <span className="text-lg">{icon}</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {formData.type === "expense" && (
                <div className="space-y-2">
                  <Label htmlFor="budget">Orçamento (opcional)</Label>
                  <Input
                    id="budget"
                    type="number"
                    step="0.01"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    placeholder="0,00"
                  />
                </div>
              )}
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button type="submit">
                  {editingCategory ? "Atualizar" : "Adicionar"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>

        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 ${category.color} rounded-full flex items-center justify-center text-white text-lg`}>
                  {category.icon}
                </div>
                <div>
                  <p className="font-medium">{category.name}</p>
                  <div className="flex items-center space-x-2">
                    <Badge variant={category.type === "income" ? "default" : "secondary"}>
                      {category.type === "income" ? "Receita" : "Despesa"}
                    </Badge>
                    {category.budget && (
                      <span className="text-sm text-muted-foreground">
                        Orçamento: R$ {category.budget.toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleEditCategory(category)}
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDeleteCategory(category.id)}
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