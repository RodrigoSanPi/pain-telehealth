"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Plus, Pencil, Trash2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface TreatmentCard {
  id: string
  title: string
  description: string
  category: string
  updated: string
}

const initialCards: TreatmentCard[] = [
  {
    id: "1",
    title: "Lower Back Pain Management",
    description: "Evidence-based strategies for chronic lower back pain",
    category: "Musculoskeletal",
    updated: "2024-01-15",
  },
  {
    id: "2",
    title: "Migraine Prevention Protocol",
    description: "Comprehensive approach to migraine prevention and management",
    category: "Neurological",
    updated: "2024-01-12",
  },
  {
    id: "3",
    title: "Arthritis Pain Relief",
    description: "Multi-modal treatment strategies for arthritis pain",
    category: "Musculoskeletal",
    updated: "2024-01-10",
  },
]

export function TreatmentCardsTable() {
  const [cards, setCards] = useState<TreatmentCard[]>(initialCards)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingCard, setEditingCard] = useState<TreatmentCard | null>(null)
  const { toast } = useToast()

  const handleDelete = (id: string) => {
    setCards(cards.filter((card) => card.id !== id))
    toast({
      title: "Treatment card deleted",
      description: "The treatment card has been successfully removed.",
    })
  }

  const handleEdit = (card: TreatmentCard) => {
    setEditingCard(card)
    setIsDialogOpen(true)
  }

  const handleSave = () => {
    setIsDialogOpen(false)
    setEditingCard(null)
    toast({
      title: "Treatment card saved",
      description: "The treatment card has been successfully updated.",
    })
  }

  return (
    <Card id="treatment-cards" className="border-border/50 bg-card/50 backdrop-blur">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Treatment Cards</CardTitle>
            <CardDescription>Manage clinical treatment protocols and guidelines</CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => setEditingCard(null)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Card
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingCard ? "Edit Treatment Card" : "Create Treatment Card"}</DialogTitle>
                <DialogDescription>
                  {editingCard ? "Update the treatment card details" : "Add a new treatment protocol"}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input id="title" defaultValue={editingCard?.title} placeholder="Treatment card title" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Input id="category" defaultValue={editingCard?.category} placeholder="e.g., Musculoskeletal" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    defaultValue={editingCard?.description}
                    placeholder="Detailed description of the treatment protocol"
                    rows={4}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSave}>Save</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Last Updated</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cards.map((card) => (
              <TableRow key={card.id}>
                <TableCell className="font-medium">{card.title}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{card.category}</Badge>
                </TableCell>
                <TableCell className="max-w-md truncate">{card.description}</TableCell>
                <TableCell className="text-muted-foreground">{card.updated}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" onClick={() => handleEdit(card)}>
                      <Pencil className="h-4 w-4" />
                      <span className="sr-only">Edit</span>
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(card.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                      <span className="sr-only">Delete</span>
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
