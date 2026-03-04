"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react"
import { DayPicker, useDayPicker } from "react-day-picker"
import { addMonths, addYears, subMonths, subYears, format } from "date-fns"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

export type CalendarProps = React.ComponentProps<typeof DayPicker> & {
  variant?: "default" | "closed-date"
}

function CustomNavigation({ variant }: { variant?: "default" | "closed-date" }) {
  const { onMonthChange, month } = useDayPicker();
  
  // Safety check: ensure month is a valid Date before formatting or manipulating
  const isValidDate = month instanceof Date && !isNaN(month.getTime());
  const displayMonth = isValidDate ? month : new Date();

  const handlePrevYear = () => onMonthChange?.(subYears(displayMonth, 1));
  const handlePrevMonth = () => onMonthChange?.(subMonths(displayMonth, 1));
  const handleNextMonth = () => onMonthChange?.(addMonths(displayMonth, 1));
  const handleNextYear = () => onMonthChange?.(addYears(displayMonth, 1));

  if (variant === "closed-date") {
    return (
      <div className="flex items-center justify-between w-full px-2 py-1">
        <div className="flex items-center space-x-1">
          <button
            onClick={handlePrevYear}
            className="h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 transition-opacity"
            title="Previous Year"
          >
            <ChevronsLeft className="h-4 w-4 text-muted-foreground" />
          </button>
          <button
            onClick={handlePrevMonth}
            className="h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 transition-opacity"
            title="Previous Month"
          >
            <ChevronLeft className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>
        
        <div className="text-sm font-bold text-black">
          {format(displayMonth, "MMM  yyyy")}
        </div>

        <div className="flex items-center space-x-1">
          <button
            onClick={handleNextMonth}
            className="h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 transition-opacity"
            title="Next Month"
          >
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </button>
          <button
            onClick={handleNextYear}
            className="h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 transition-opacity"
            title="Next Year"
          >
            <ChevronsRight className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center space-x-1">
      <button
        onClick={handlePrevYear}
        className={cn(
          buttonVariants({ variant: "outline" }),
          "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"
        )}
        title="Previous Year"
      >
        <ChevronsLeft className="h-4 w-4" />
      </button>
      <button
        onClick={handlePrevMonth}
        className={cn(
          buttonVariants({ variant: "outline" }),
          "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"
        )}
        title="Previous Month"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        onClick={handleNextMonth}
        className={cn(
          buttonVariants({ variant: "outline" }),
          "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"
        )}
        title="Next Month"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
      <button
        onClick={handleNextYear}
        className={cn(
          buttonVariants({ variant: "outline" }),
          "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"
        )}
        title="Next Year"
      >
        <ChevronsRight className="h-4 w-4" />
      </button>
    </div>
  )
}

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  variant = "default",
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3 bg-white", className)}
      classNames={{
        months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
        month: "space-y-4",
        caption: cn(
          "flex pt-1 relative items-center",
          variant === "closed-date" ? "w-full justify-between" : "justify-center"
        ),
        caption_label: cn(
          "text-sm font-medium",
          variant === "closed-date" && "hidden"
        ),
        nav: cn(
          "flex items-center space-x-1",
          variant === "closed-date" ? "w-full" : "absolute right-0 top-0"
        ),
        table: "w-full border-collapse space-y-1",
        head_row: "flex w-full mb-2",
        head_cell: "text-muted-foreground w-9 font-normal text-[0.8rem] text-center",
        row: "flex w-full mt-1",
        cell: "h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
        day: cn(
          buttonVariants({ variant: "ghost" }),
          "h-9 w-9 p-0 font-normal aria-selected:opacity-100 hover:bg-muted/50 transition-colors"
        ),
        day_range_end: "day-range-end",
        day_selected:
          "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
        day_today: "text-primary font-bold",
        day_outside:
          "day-outside text-muted-foreground/30 aria-selected:bg-accent/50 aria-selected:text-muted-foreground",
        day_disabled: "text-muted-foreground opacity-50",
        day_range_middle:
          "aria-selected:bg-accent aria-selected:text-accent-foreground",
        day_hidden: "invisible",
        footer: "pt-4 mt-4 border-t flex justify-center",
        ...classNames,
      }}
      formatters={{
        formatWeekdayName: (date) => format(date, "eeeee"), // e.g., 'Su'
      }}
      components={{
        Nav: () => <CustomNavigation variant={variant} />,
      }}
      footer={
        variant === "closed-date" ? (
          <button
            onClick={() => {
              const today = new Date();
              props.onSelect?.(today, today, { selected: true }, {} as any);
              props.onMonthChange?.(today);
            }}
            className="text-primary hover:underline font-medium text-sm transition-all"
          >
            Today
          </button>
        ) : null
      }
      {...props}
    />
  )
}
Calendar.displayName = "Calendar"

export { Calendar }