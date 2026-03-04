"use client";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import React from "react";
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

export function InfoLinkButton({ label, value }: { label: string, value?: string }) {
    return (
        <div className="space-y-1">
            <Label className="font-bold text-black">{label}</Label>
            <div className="relative">
                <Input disabled value={value} className="bg-secondary opacity-70 border-[#E5E5E5]" />
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <div className="absolute inset-0 cursor-pointer" title={`View info for ${label}`}></div>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>{label} Info</AlertDialogTitle>
                            <AlertDialogDescription>
                                This is a read-only view of the data for '{value}'.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogAction>OK</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </div>
        </div>
    )
}

export function DatePickerField({ label, dateVal, showTime = false, disabled = false, isClosedDate = false }: { label:string, dateVal?: Date, showTime?: boolean, disabled?: boolean, isClosedDate?: boolean }) {
    // Ensure initial date is always a valid Date object or undefined, never a string or invalid Date
    const initialDate = React.useMemo(() => {
        if (!dateVal) return undefined;
        const d = new Date(dateVal);
        return isNaN(d.getTime()) ? undefined : d;
    }, [dateVal]);

    const [date, setDate] = React.useState<Date | undefined>(initialDate);
    const [isOpen, setIsOpen] = React.useState(false);
    const dateFormat = showTime ? "yyyy-MM-dd HH:mm:ss" : "yyyy-MM-dd";

    return (
        <div className="space-y-1">
            <Label className="font-bold text-black">{label}</Label>
            <Popover open={isOpen} onOpenChange={setIsOpen}>
              <PopoverTrigger asChild disabled={disabled}>
                <Button 
                    variant="outline" 
                    onClick={() => !disabled && setIsOpen(true)}
                    className={cn(
                        "w-full justify-start text-left font-normal h-10 px-3 transition-colors",
                        disabled 
                            ? "bg-secondary opacity-70 cursor-not-allowed border-[#E5E5E5]" 
                            : "bg-white hover:bg-muted/30 border-[#E5E5E5]",
                        !date && "text-muted-foreground"
                    )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, dateFormat) : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              {!disabled && (
                <PopoverContent className="w-auto p-0" align="start">
                    <Calendar 
                        mode="single" 
                        selected={date} 
                        onSelect={(newDate) => {
                            setDate(newDate);
                            setIsOpen(false);
                        }} 
                        variant={isClosedDate ? "closed-date" : "default"}
                        initialFocus 
                    />
                </PopoverContent>
              )}
            </Popover>
        </div>
    )
}