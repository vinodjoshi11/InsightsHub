"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Popover, PopoverTrigger } from "@/components/ui/popover"
import { ComboboxTrigger } from "./combobox-trigger"
import { ComboboxBadges } from "./combobox-badges"
import { ComboboxDropdown } from "./combobox-dropdown"
import type { ComboboxProps } from "./combobox.types"

export type { ComboboxOption, ComboboxProps } from "./combobox.types"

export function Combobox(props: ComboboxProps) {
  const {
    options,
    placeholder = "Select...",
    searchPlaceholder = "Search...",
    emptyText = "No results found.",
    disabled = false,
    className,
    buttonClassName,
    contentClassName,
    id,
    align = "start",
    sideOffset = 6,
    alignOffset = 0,
    icon,
    hasClear = false,
    showBadges = true,
    keepPlaceholderForMultiple = true,
  } = props

  const [open, setOpen] = React.useState(false)

  // ── Derived ───────────────────────────────────────────────────────────────
  const selectedValues: string[] = props.multiple
    ? (props.value ?? [])
    : props.value ? [props.value] : []

  const isSelected = (val: string) => selectedValues.includes(val)
  const hasValue = selectedValues.length > 0

  // ── Handlers ─────────────────────────────────────────────────────────────
  const handleToggle = (val: string) => {
    if (props.multiple) {
      const next = isSelected(val)
        ? selectedValues.filter(v => v !== val)
        : [...selectedValues, val]
      props.onChange(next)
    } else {
      props.onChange(isSelected(val) ? "" : val)
      setOpen(false)
    }
  }

  const handleRemove = (val: string) => {
    if (props.multiple) props.onChange(selectedValues.filter(v => v !== val))
    else props.onChange("")
  }

  const handleClear = () => {
    if (props.multiple) props.onChange([])
    else props.onChange("")
  }

  // ── Trigger label ─────────────────────────────────────────────────────────
  const triggerLabel = React.useMemo(() => {
    if (props.multiple) {
      return keepPlaceholderForMultiple
        ? placeholder
        : hasValue ? `${selectedValues.length} selected` : placeholder
    }
    return options.find(o => o.value === props.value)?.label ?? placeholder
  }, [props, options, placeholder, keepPlaceholderForMultiple, hasValue, selectedValues.length])

  const selectedOption = !props.multiple
    ? options.find(o => o.value === props.value)
    : undefined

  return (
    <div className={cn("flex w-full flex-col gap-2", className)}>

      {/* Selected badges — multi only */}
      {showBadges && props.multiple && (
        <ComboboxBadges
          selectedValues={selectedValues}
          options={options}
          onRemove={handleRemove}
        />
      )}

      <Popover open={open} onOpenChange={setOpen} modal={false}>
        <PopoverTrigger asChild>
          <ComboboxTrigger
            id={id}
            disabled={disabled}
            hasValue={hasValue}
            hasClear={hasClear}
            icon={icon}
            triggerLabel={triggerLabel}
            buttonClassName={buttonClassName}
            multiple={props.multiple}
            selectedOption={selectedOption}
            onClear={e => { e.preventDefault(); e.stopPropagation(); handleClear() }}
          />
        </PopoverTrigger>

        <ComboboxDropdown
          options={options}
          selectedValues={selectedValues}
          searchPlaceholder={searchPlaceholder}
          emptyText={emptyText}
          hasClear={hasClear}
          hasValue={hasValue}
          align={align}
          sideOffset={sideOffset}
          alignOffset={alignOffset}
          contentClassName={contentClassName}
          onToggle={handleToggle}
          onClear={handleClear}
        />
      </Popover>
    </div>
  )
}
