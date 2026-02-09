"use client";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarIcon, ChevronDown } from "lucide-react";
import { format } from "date-fns";
import React from "react";
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

export function InfoLinkButton({ label, value }: { label: string, value?: string }) {
    return (
        <div className="space-y-1">
            <Label>{label}</Label>
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button
                        variant="outline"
                        className="w-full justify-between font-normal bg-secondary text-foreground opacity-70 cursor-default hover:bg-secondary"
                        disabled
                    >
                        <span>{value}</span>
                        <div className="flex items-center gap-1 text-muted-foreground">
                            <ChevronDown className="h-4 w-4" />
                        </div>
                    </Button>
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
    )
}

export function DatePickerField({ label, dateVal, showTime = false, disabled = false }: { label:string, dateVal?: Date, showTime?: boolean, disabled?: boolean }) {
    const [date, setDate] = React.useState<Date | undefined>(dateVal);
    const dateFormat = showTime ? "yyyy-MM-dd HH:mm:ss" : "yyyy-MM-dd";

    if (disabled) {
        return (
            <div className="space-y-1">
                <Label>{label}</Label>
                <div className="relative flex items-center">
                    <CalendarIcon className="absolute left-3 h-4 w-4 text-muted-foreground" />
                    <Input disabled value={date ? format(date, dateFormat) : ''} className="pl-10" />
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-1">
            <Label>{label}</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className={cn("w-full justify-start text-left font-normal bg-card", !date && "text-muted-foreground")}>
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, dateFormat) : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
              </PopoverContent>
            </Popover>
        </div>
    )
}
