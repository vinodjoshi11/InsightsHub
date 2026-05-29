"use client"

import * as React from "react"
import { ChevronsUpDown, X } from "lucide-react"
import { cn } from "@/lib/utils"
import type { ComboboxOption } from "./combobox.types"

interface ComboboxTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  hasValue: boolean
  hasClear?: boolean
  icon?: React.ReactNode
  triggerLabel: string
  buttonClassName?: string
  multiple?: boolean
  selectedOption?: ComboboxOption
  onClear: (e: React.MouseEvent) => void
}

export const ComboboxTrigger = React.forwardRef<HTMLButtonElement, ComboboxTriggerProps>(
  function ComboboxTrigger(
    {
      hasValue,
      hasClear,
      icon,
      triggerLabel,
      buttonClassName,
      multiple,
      selectedOption,
      onClear,
      className,
      ...props   // ← spread includes onClick, aria-*, data-* from PopoverTrigger
    },
    ref
  ) {
    return (
      <button
        ref={ref}
        type="button"
        role="combobox"
        className={cn(
          "flex h-10 w-full items-center justify-between gap-2 rounded-md border border-border bg-background px-3 py-2 text-sm font-normal transition-colors",
          "focus:outline-none focus:ring-2 focus:ring-ring",
          "disabled:cursor-not-allowed disabled:opacity-50",
          !hasValue && "text-muted-foreground",
          buttonClassName,
          className
        )}
        {...props}
      >
        <span className="flex min-w-0 items-center gap-2 truncate">
          {icon && <span className="shrink-0 text-muted-foreground">{icon}</span>}

          {!multiple && hasValue && selectedOption?.color ? (
            <span className={cn(
              "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
              selectedOption.color
            )}>
              {selectedOption.label}
            </span>
          ) : (
            <span className="truncate">{triggerLabel}</span>
          )}
        </span>

        <span className="flex shrink-0 items-center gap-1">
          {hasValue && hasClear && (
            <span
              role="button"
              aria-label="Clear"
              onMouseDown={onClear}
              className="rounded p-0.5 text-muted-foreground hover:text-foreground hover:bg-muted"
            >
              <X className="h-3.5 w-3.5" />
            </span>
          )}
          <ChevronsUpDown className="h-4 w-4 opacity-50" />
        </span>
      </button>
    )
  }
)
