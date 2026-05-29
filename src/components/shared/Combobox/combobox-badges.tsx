"use client"

import { X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import type { ComboboxOption } from "./combobox.types"

interface ComboboxBadgesProps {
  selectedValues: string[]
  options: ComboboxOption[]
  onRemove: (val: string) => void
}

export function ComboboxBadges({ selectedValues, options, onRemove }: ComboboxBadgesProps) {
  if (selectedValues.length === 0) return null

  return (
    <div className="flex flex-wrap gap-1">
      {selectedValues.map(val => {
        const opt = options.find(o => o.value === val)
        if (!opt) return null
        return (
          <Badge
            key={val}
            className={cn("flex items-center gap-1 pr-1", opt.color)}
          >
            {opt.label}
            <button
              type="button"
              onClick={e => { e.stopPropagation(); onRemove(val) }}
              className="ml-0.5 inline-flex h-4 w-4 items-center justify-center rounded-sm text-muted-foreground hover:text-foreground"
              aria-label={`Remove ${opt.label}`}
            >
              <X className="h-3 w-3" />
            </button>
          </Badge>
        )
      })}
    </div>
  )
}
