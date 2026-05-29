'use client'

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Loader2 } from "lucide-react"
import type { ReactNode } from "react"

export type AppDialogProps = {
    isOpen: boolean
    onOpenChange: (open: boolean) => void
    title: string
    description?: string
    children?: ReactNode
    onSave?: () => void
    onCancel?: () => void
    saveText?: string
    cancelText?: string
    saveDisabled?: boolean
    saveLoading?: boolean
    className?: string
    footer?: ReactNode
}

export const AppDialog = ({
    isOpen,
    onOpenChange,
    title,
    description,
    children,
    onSave,
    onCancel,
    saveText = "Save",
    cancelText = "Cancel",
    saveDisabled,
    saveLoading = false,
    className,
    footer,
}: AppDialogProps) => {
    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className={cn("sm:max-w-lg", className)}>
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                    {description && <DialogDescription>{description}</DialogDescription>}
                </DialogHeader>
                <div className="py-2">{children}</div>
                <DialogFooter className="gap-3 sm:gap-2">
                    {footer ?? (
                        <div className="flex gap-2 justify-end">
                            <Button variant="outline" onClick={onCancel ?? (() => onOpenChange(false))}>
                                {cancelText}
                            </Button>
                            <Button className="bg-max-teal hover:bg-max-teal/90 text-white" onClick={onSave} disabled={saveDisabled || saveLoading}>
                                {saveLoading ? (
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                ) : null}
                                {saveText}
                            </Button>
                        </div>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
