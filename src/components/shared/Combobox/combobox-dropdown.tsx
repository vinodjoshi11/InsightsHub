"use client"

import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { PopoverContent } from "@/components/ui/popover"
import {
  SearchBox,
  SearchBoxDivider,
  SearchBoxEmpty,
  SearchBoxGroup,
  SearchBoxInput,
  SearchBoxItem,
  SearchBoxList,
} from "@/components/ui/search-box"
import { prefixFilter } from "./combobox.utils"
import type { ComboboxOption } from "./combobox.types"

interface ComboboxDropdownProps {
  options: ComboboxOption[]
  selectedValues: string[]
  searchPlaceholder?: string
  emptyText?: string
  hasClear?: boolean
  hasValue: boolean
  align?: "start" | "center" | "end"
  sideOffset?: number
  alignOffset?: number
  contentClassName?: string
  onToggle: (val: string) => void
  onClear: () => void
}

export function ComboboxDropdown({
  options,
  selectedValues,
  searchPlaceholder = "Search...",
  emptyText = "No results found.",
  hasClear,
  hasValue,
  align = "start",
  sideOffset = 6,
  alignOffset = 0,
  contentClassName,
  onToggle,
  onClear,
}: ComboboxDropdownProps) {
  const isSelected = (val: string) => selectedValues.includes(val)

  return (
    <PopoverContent
      side="bottom"
      align={align}
      alignOffset={alignOffset}
      sideOffset={sideOffset}
      className={cn(
        "p-0 w-[var(--radix-popper-anchor-width)] min-w-[220px]",
        contentClassName
      )}
    >
      <SearchBox filter={prefixFilter}>
        <SearchBoxInput placeholder={searchPlaceholder} />
        <SearchBoxList className="max-h-52 overflow-y-auto overscroll-contain">
          <SearchBoxEmpty>{emptyText}</SearchBoxEmpty>

          {/* Clear row */}
          {hasClear && hasValue && (
            <>
              <SearchBoxGroup>
                <SearchBoxItem
                  onSelect={onClear}
                  className="justify-center text-center text-xs text-muted-foreground border-0"
                >
                  Clear selection
                </SearchBoxItem>
              </SearchBoxGroup>
              <SearchBoxDivider />
            </>
          )}

          <SearchBoxGroup>
            {options.map(option => {
              const selected = isSelected(option.value)
              return (
                <SearchBoxItem
                  key={option.value}
                  value={`${option.label} ${option.value}`}
                  keywords={[option.value]}
                  disabled={option.disabled}
                  onSelect={() => onToggle(option.value)}
                  className="items-start"
                >
                  <Check className={cn(
                    "h-4 w-4 shrink-0 mt-0.5 transition-opacity",
                    selected ? "opacity-100 text-max-teal" : "opacity-0"
                  )} />
                  <span className="flex flex-col gap-0.5">
                    {option.color ? (
                      <span className={cn(
                        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium w-fit",
                        option.color
                      )}>
                        {option.label}
                      </span>
                    ) : (
                      <span className="text-sm font-medium">{option.label}</span>
                    )}
                    {option.subLabel && (
                      <span className="text-xs text-muted-foreground">{option.subLabel}</span>
                    )}
                  </span>
                </SearchBoxItem>
              )
            })}
          </SearchBoxGroup>
        </SearchBoxList>
      </SearchBox>
    </PopoverContent>
  )
}
