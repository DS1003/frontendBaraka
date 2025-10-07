"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import {
  Upload,
  FileSpreadsheet,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Download,
  Eye,
  Settings,
  Play,
} from "lucide-react"

interface ImportStep {
  id: string
  title: string
  status: "pending" | "active" | "completed" | "error"
}

interface ColumnMapping {
  excelColumn: string
  systemField: string
  required: boolean
  dataType: string
  sample?: string
}

const importSteps: ImportStep[] = [
  { id: "upload", title: "Upload du fichier", status: "completed" },
  { id: "mapping", title: "Mapping des colonnes", status: "active" },
  { id: "validation", title: "Validation des données", status: "pending" },
  { id: "import", title: "Import des données", status: "pending" },
]

const systemFields = [
  { id: "name", label: "Nom du produit", required: true, type: "text" },
  { id: "sku", label: "SKU", required: true, type: "text" },
  { id: "price", label: "Prix", required: true, type: "number" },
  { id: "stock", label: "Stock", required: true, type: "number" },
  { id: "category", label: "Catégorie", required: false, type: "text" },
  { id: "description", label: "Description", required: false, type: "text" },
  { id: "weight", label: "Poids", required: false, type: "number" },
  { id: "status", label: "Statut", required: false, type: "select" },
]

const mockExcelData = [
  { A: "MacBook Pro 16", B: "MBP-16-001", C: "2499", D: "15", E: "Ordinateurs", F: "MacBook Pro 16 pouces" },
  { A: "iPhone 15 Pro", B: "IPH-15P-001", C: "1199", D: "25", E: "Smartphones", F: "iPhone 15 Pro 128GB" },
  { A: "AirPods Pro", B: "APP-001", C: "249", D: "50", E: "Audio", F: "AirPods Pro 2ème génération" },
]

export function ExcelImport() {
  const [currentStep, setCurrentStep] = useState("mapping")
  const [file, setFile] = useState<File | null>(null)
  const [mappings, setMappings] = useState<ColumnMapping[]>([
    { excelColumn: "A", systemField: "name", required: true, dataType: "text", sample: "MacBook Pro 16" },
    { excelColumn: "B", systemField: "sku", required: true, dataType: "text", sample: "MBP-16-001" },
    { excelColumn: "C", systemField: "price", required: true, dataType: "number", sample: "2499" },
    { excelColumn: "D", systemField: "stock", required: true, dataType: "number", sample: "15" },
    { excelColumn: "E", systemField: "category", required: false, dataType: "text", sample: "Ordinateurs" },
    {
      excelColumn: "F",
      systemField: "description",
      required: false,
      dataType: "text",
      sample: "MacBook Pro 16 pouces",
    },
  ])
  const [validationResults, setValidationResults] = useState<any[]>([])
  const [importProgress, setImportProgress] = useState(0)
  const [isProcessing, setIsProcessing] = useState(false)
  const { toast } = useToast()

  const handleFileUpload = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const uploadedFile = event.target.files?.[0]
      if (uploadedFile) {
        setFile(uploadedFile)
        toast({
          title: "Fichier uploadé",
          description: `${uploadedFile.name} a été uploadé avec succès.`,
        })
      }
    },
    [toast],
  )

  const handleMappingChange = (index: number, field: string, value: string) => {
    setMappings((prev) => prev.map((mapping, i) => (i === index ? { ...mapping, [field]: value } : mapping)))
  }

  const validateData = async () => {
    setIsProcessing(true)
    setCurrentStep("validation")

    // Simulate validation
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const results = mockExcelData.map((row, index) => ({
      row: index + 1,
      status: Math.random() > 0.2 ? "valid" : "error",
      errors: Math.random() > 0.2 ? [] : ["Prix invalide", "SKU déjà existant"],
      data: row,
    }))

    setValidationResults(results)
    setIsProcessing(false)

    toast({
      title: "Validation terminée",
      description: `${results.filter((r) => r.status === "valid").length} lignes valides sur ${results.length}`,
    })
  }

  const startImport = async () => {
    setIsProcessing(true)
    setCurrentStep("import")
    setImportProgress(0)

    // Simulate import progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise((resolve) => setTimeout(resolve, 200))
      setImportProgress(i)
    }

    setIsProcessing(false)
    toast({
      title: "Import terminé",
      description: "Les données ont été importées avec succès.",
    })
  }

  return (
    <div className="space-y-6">
      {/* Progress Steps */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Import Excel - Étapes</CardTitle>
          <CardDescription>Suivez les étapes pour importer vos données</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            {importSteps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                    step.status === "completed"
                      ? "bg-chart-3 border-chart-3 text-white"
                      : step.status === "active"
                        ? "bg-primary border-primary text-white"
                        : step.status === "error"
                          ? "bg-destructive border-destructive text-white"
                          : "bg-muted border-muted-foreground text-muted-foreground"
                  }`}
                >
                  {step.status === "completed" ? (
                    <CheckCircle className="h-4 w-4" />
                  ) : step.status === "error" ? (
                    <XCircle className="h-4 w-4" />
                  ) : (
                    <span className="text-xs font-medium">{index + 1}</span>
                  )}
                </div>
                <div className="ml-2">
                  <p className="text-sm font-medium">{step.title}</p>
                </div>
                {index < importSteps.length - 1 && <div className="w-16 h-px bg-border mx-4"></div>}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* File Upload */}
      {currentStep === "upload" && (
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Upload className="h-5 w-5" />
              <span>Upload du fichier Excel</span>
            </CardTitle>
            <CardDescription>Sélectionnez le fichier Excel contenant vos données produits</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-border/50 rounded-lg p-8 text-center">
              <FileSpreadsheet className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-lg font-medium mb-2">Glissez-déposez votre fichier Excel ici</p>
              <p className="text-muted-foreground mb-4">ou cliquez pour parcourir vos fichiers</p>
              <input type="file" accept=".xlsx,.xls" onChange={handleFileUpload} className="hidden" id="file-upload" />
              <label htmlFor="file-upload">
                <Button className="bg-primary hover:bg-primary/90" asChild>
                  <span>Choisir un fichier</span>
                </Button>
              </label>
              {file && (
                <div className="mt-4 p-3 bg-muted/20 rounded-lg">
                  <p className="text-sm font-medium">{file.name}</p>
                  <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(1)} KB</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Column Mapping */}
      {currentStep === "mapping" && (
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Settings className="h-5 w-5" />
              <span>Mapping des colonnes</span>
            </CardTitle>
            <CardDescription>Associez les colonnes de votre fichier Excel aux champs système</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="rounded-lg border border-border/50 bg-card/30">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border/50">
                      <TableHead>Colonne Excel</TableHead>
                      <TableHead>Exemple de données</TableHead>
                      <TableHead>Champ système</TableHead>
                      <TableHead>Requis</TableHead>
                      <TableHead>Type</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mappings.map((mapping, index) => (
                      <TableRow key={index} className="border-border/50">
                        <TableCell className="font-mono font-medium">{mapping.excelColumn}</TableCell>
                        <TableCell className="text-muted-foreground">{mapping.sample}</TableCell>
                        <TableCell>
                          <Select
                            value={mapping.systemField}
                            onValueChange={(value) => handleMappingChange(index, "systemField", value)}
                          >
                            <SelectTrigger className="bg-input border-border/50">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="ignore">-- Ignorer cette colonne --</SelectItem>
                              {systemFields.map((field) => (
                                <SelectItem key={field.id} value={field.id}>
                                  {field.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>
                          {mapping.required ? (
                            <Badge variant="secondary" className="text-destructive bg-destructive/10">
                              Requis
                            </Badge>
                          ) : (
                            <Badge variant="secondary" className="text-muted-foreground bg-muted">
                              Optionnel
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{mapping.dataType}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline" className="bg-transparent border-border/50">
                  <Eye className="h-4 w-4 mr-2" />
                  Prévisualiser
                </Button>
                <Button onClick={validateData} disabled={isProcessing} className="bg-primary hover:bg-primary/90">
                  {isProcessing ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2"></div>
                      Validation...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Valider les données
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Validation Results */}
      {currentStep === "validation" && validationResults.length > 0 && (
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5" />
              <span>Résultats de validation</span>
            </CardTitle>
            <CardDescription>
              {validationResults.filter((r) => r.status === "valid").length} lignes valides sur{" "}
              {validationResults.length}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="rounded-lg border border-border/50 bg-card/30 max-h-64 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border/50">
                      <TableHead>Ligne</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Nom du produit</TableHead>
                      <TableHead>SKU</TableHead>
                      <TableHead>Erreurs</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {validationResults.map((result, index) => (
                      <TableRow key={index} className="border-border/50">
                        <TableCell className="font-mono">{result.row}</TableCell>
                        <TableCell>
                          {result.status === "valid" ? (
                            <Badge variant="secondary" className="text-chart-3 bg-chart-3/10">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Valide
                            </Badge>
                          ) : (
                            <Badge variant="secondary" className="text-destructive bg-destructive/10">
                              <XCircle className="h-3 w-3 mr-1" />
                              Erreur
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>{result.data.A}</TableCell>
                        <TableCell className="font-mono">{result.data.B}</TableCell>
                        <TableCell className="text-destructive text-sm">
                          {result.errors.length > 0 ? result.errors.join(", ") : "-"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline" className="bg-transparent border-border/50">
                  <Download className="h-4 w-4 mr-2" />
                  Exporter les erreurs
                </Button>
                <Button
                  onClick={startImport}
                  disabled={isProcessing || validationResults.filter((r) => r.status === "valid").length === 0}
                  className="bg-primary hover:bg-primary/90"
                >
                  {isProcessing ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2"></div>
                      Import...
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Lancer l'import
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Import Progress */}
      {currentStep === "import" && (
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Play className="h-5 w-5" />
              <span>Import en cours</span>
            </CardTitle>
            <CardDescription>Import des données validées dans le système</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Progression</span>
                  <span>{importProgress}%</span>
                </div>
                <Progress value={importProgress} className="h-2" />
              </div>

              {importProgress === 100 && (
                <div className="p-4 bg-chart-3/10 border border-chart-3/20 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-chart-3" />
                    <div>
                      <p className="font-medium text-chart-3">Import terminé avec succès</p>
                      <p className="text-sm text-muted-foreground">
                        {validationResults.filter((r) => r.status === "valid").length} produits ont été importés
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
