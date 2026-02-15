export interface DiffItem {
  id: string
  title: string
  date: string
  status: 'analyzed' | 'pending' | 'processing'
  businessImpact: string
  technicalChanges: string
  breakingChange: boolean
  securityImpact: boolean
  severity: 'low' | 'medium' | 'high'
  rawDiff: string
}