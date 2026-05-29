'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { RichTextEditor } from '@/components/ui/rich-text-editor'
import { createCustomer } from '@/lib/client/customers.client'
import type { CustomerCreate } from '@/lib/dtos/customer.dto'
import { Combobox } from '@/components/shared/Combobox'

interface CustomerFormProps {
  onSuccess: () => void
  onCancel: () => void
}

const INTEREST_OPTIONS = ['SaaS', 'Cloud', 'AI', 'Security', 'Fintech']
const REGIONS = ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East']

const STATUS_OPTIONS = [
  { value: 'active', label: 'Active', },
  { value: 'inactive', label: 'Inactive', },
  { value: 'at-risk', label: 'At Risk', },
  { value: 'churned', label: 'Churned', },
  { value: 'prospect', label: 'Prospect', },
  { value: 'onboarding', label: 'Onboarding', },
  { value: 'suspended', label: 'Suspended', },
  { value: 'trial', label: 'Trial', },
]


export function CustomerForm({ onSuccess, onCancel }: CustomerFormProps) {
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Form State
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'active' | 'inactive' | 'at-risk'>('active')
  const [healthScore, setHealthScore] = useState<number>(100)
  const [region, setRegion] = useState('')
  const [contactMethod, setContactMethod] = useState<'email' | 'phone' | 'slack'>('email')
  const [interests, setInterests] = useState<string[]>([])
  const [notes, setNotes] = useState('')
  const [marketingOptIn, setMarketingOptIn] = useState(true)

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!name.trim()) newErrors.name = 'Name is required'
    if (!company.trim()) newErrors.company = 'Company is required'
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) newErrors.email = 'Valid email is required'
    if (healthScore < 0 || healthScore > 100) newErrors.healthScore = 'Must be between 0 and 100'
    if (!region) newErrors.region = 'Region is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) {
      toast.error('Please fill in all required fields.')
      return
    }

    setLoading(true)
    try {
      const payload: CustomerCreate = {
        name,
        company,
        email,
        status,
        healthScore,
        region,
        contactMethod,
        interests,
        notes,
        marketingOptIn
      }

      await createCustomer(payload)
      toast.success('Customer added successfully!')
      onSuccess()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to add customer')
    } finally {
      setLoading(false)
    }
  }

  const toggleInterest = (i: string) => {
    setInterests(prev =>
      prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Input Text */}
        <div>
          <Label htmlFor="name">Name *</Label>
          <Input
            id="name"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="John Doe"
          />
          {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
        </div>

        {/* Input Text */}
        <div>
          <Label htmlFor="company">Company *</Label>
          <Input
            id="company"
            value={company}
            onChange={e => setCompany(e.target.value)}
            placeholder="Acme Corp"
          />
          {errors.company && <p className="mt-1 text-sm text-red-500">{errors.company}</p>}
        </div>

        {/* Input Email */}
        <div>
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="john@example.com"
          />
          {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
        </div>

        {/* Input Number */}
        <div>
          <Label htmlFor="healthScore">Health Score (0-100) *</Label>
          <Input
            id="healthScore"
            type="number"
            min={0}
            max={100}
            value={healthScore}
            onChange={e => setHealthScore(parseInt(e.target.value) || 0)}
          />
          {errors.healthScore && <p className="mt-1 text-sm text-red-500">{errors.healthScore}</p>}
        </div>

        {/* Searchable Status Select */}
        <div>
          <Label htmlFor="status">Status</Label>
          <Combobox
            id="status"
            value={status}
            onChange={(v) => setStatus(v as any)}
            options={STATUS_OPTIONS}
            placeholder="Select a status"
            searchPlaceholder="Search status..."
          />
        </div>

        {/* Dropdown with Search (Searchable Datalist via standard web API) */}
        <div>
          <Label htmlFor="region">Region *</Label>
          <Input
            id="region"
            list="regions-list"
            value={region}
            onChange={e => setRegion(e.target.value)}
            placeholder="Search or select region..."
            autoComplete='off'
          />
          <datalist id="regions-list">
            {REGIONS.map(r => <option key={r} value={r} />)}
          </datalist>
          {errors.region && <p className="mt-1 text-sm text-red-500">{errors.region}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Radio Buttons */}
        <div>
          <Label>Preferred Contact Method</Label>
          <RadioGroup
            className="mt-2 space-y-2"
            value={contactMethod}
            onValueChange={(v: any) => setContactMethod(v)}
          >
            {[
              { id: 'contact-email', value: 'email', label: 'Email' },
              { id: 'contact-phone', value: 'phone', label: 'Phone' },
              { id: 'contact-slack', value: 'slack', label: 'Slack' }
            ].map(method => (
              <div key={method.value} className="flex items-center gap-2">
                <RadioGroupItem value={method.value} id={method.id} />
                <Label htmlFor={method.id} className="cursor-pointer mb-0 pb-0 text-sm font-normal">{method.label}</Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Multi-Select via Checkboxes */}
        <div>
          <Label>Interests</Label>
          <div className="mt-2 space-y-2 max-h-32 overflow-y-auto border border-border rounded-lg p-3">
            {INTEREST_OPTIONS.map(interest => (
              <div key={interest} className="flex items-center gap-2">
                <Checkbox
                  id={`interest-${interest}`}
                  checked={interests.includes(interest)}
                  onCheckedChange={() => toggleInterest(interest)}
                />
                <Label htmlFor={`interest-${interest}`} className="mb-0 text-sm cursor-pointer font-normal">{interest}</Label>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Text Area (Text Editor) */}
      <div>
        <Label htmlFor="notes">Notes / Details</Label>
        <div className="mt-2">
          <RichTextEditor
            value={notes}
            onChange={setNotes}
            placeholder="Add detailed formatted notes here..."
          />
        </div>
      </div>

      {/* Single Checkbox */}
      <div className="flex items-center gap-2 pt-2">
        <Checkbox
          id="marketingOptIn"
          checked={marketingOptIn}
          onCheckedChange={(c) => setMarketingOptIn(c as boolean)}
        />
        <Label htmlFor="marketingOptIn" className="mb-0 text-sm font-medium cursor-pointer">
          Opt-in to marketing communications
        </Label>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-6">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={loading} className="bg-max-teal hover:bg-max-teal-light text-white">
          {loading ? 'Adding...' : 'Add Customer'}
        </Button>
      </div>
    </form>
  )
}
