"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { RefreshCw, FileText } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const kbEntries = [
  {
    id: "1",
    filename: "chronic_pain_guidelines_2024.pdf",
    chunks: 142,
    uploaded: "2024-01-15",
    status: "indexed",
  },
  {
    id: "2",
    filename: "pharmacological_interventions.pdf",
    chunks: 98,
    uploaded: "2024-01-14",
    status: "indexed",
  },
  {
    id: "3",
    filename: "non_pharmacological_treatments.pdf",
    chunks: 76,
    uploaded: "2024-01-13",
    status: "indexed",
  },
  {
    id: "4",
    filename: "patient_education_materials.pdf",
    chunks: 54,
    uploaded: "2024-01-12",
    status: "indexed",
  },
]

export function KnowledgeBaseTable() {
  const { toast } = useToast()

  const handleReindex = () => {
    toast({
      title: "Re-indexing started",
      description: "The knowledge base is being re-indexed. This may take a few minutes.",
    })
  }

  return (
    <Card id="knowledge-base" className="border-border/50 bg-card/50 backdrop-blur">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Knowledge Base</CardTitle>
            <CardDescription>Manage uploaded documents and RAG indexing</CardDescription>
          </div>
          <Button variant="outline" onClick={handleReindex}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Re-index
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Document</TableHead>
              <TableHead>Chunks</TableHead>
              <TableHead>Upload Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {kbEntries.map((entry) => (
              <TableRow key={entry.id}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{entry.filename}</span>
                  </div>
                </TableCell>
                <TableCell>{entry.chunks}</TableCell>
                <TableCell className="text-muted-foreground">{entry.uploaded}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className="bg-green-500/10 text-green-500">
                    {entry.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
