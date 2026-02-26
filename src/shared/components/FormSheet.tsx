"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { FormSheetProps } from "@/shared/types/form";

export function FormSheet({
  open,
  onOpenChange,
  title,
  description,
  children,
}: FormSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="overflow-y-auto sm:max-w-lg"
        aria-describedby={description ? "form-sheet-desc" : undefined}
      >
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          {description && (
            <p id="form-sheet-desc" className="text-sm text-muted-foreground">
              {description}
            </p>
          )}
        </SheetHeader>
        <div className="mt-6">{children}</div>
      </SheetContent>
    </Sheet>
  );
}
