import type * as React from "react"

export interface ComboboxOption {
  value: string
  label: string
  /** tailwind classes for a colored badge e.g. 'bg-emerald-100 text-emerald-700' */
  color?: string
  /** secondary description shown below the label */
  subLabel?: string
  disabled?: boolean
}

type BaseProps = {
  options: ComboboxOption[]
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: string
  disabled?: boolean
  className?: string
  buttonClassName?: string
  contentClassName?: string
  id?: string
  align?: "start" | "center" | "end"
  sideOffset?: number
  alignOffset?: number
  icon?: React.ReactNode
  hasClear?: boolean
  /** show selected badges above the trigger (multi only) */
  showBadges?: boolean
  /** keep placeholder text even when items are selected (multi only) */
  keepPlaceholderForMultiple?: boolean
}

export type SingleProps = BaseProps & {
  multiple?: false
  value: string
  onChange: (value: string) => void
}

export type MultiProps = BaseProps & {
  multiple: true
  value: string[]
  onChange: (value: string[]) => void
}

export type ComboboxProps = SingleProps | MultiProps
