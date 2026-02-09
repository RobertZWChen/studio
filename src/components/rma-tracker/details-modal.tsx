"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { X } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

interface DetailsModalProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  title: string;
  children: React.ReactNode;
  className?: string;
}

export function DetailsModal({ isOpen, setIsOpen, title, children, className }: DetailsModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className={cn("sm:max-w-[960px] border-heavy rounded-lg bg-card p-0 flex flex-col max-h-[85vh]", className)}>
        <DialogHeader className="p-4 shrink-0">
          <DialogTitle className="text-xl">{title}</DialogTitle>
           <DialogClose asChild>
             <Button variant="ghost" size="icon" className="absolute right-4 top-4 h-8 w-8">
              <X className="h-5 w-5" />
              <span className="sr-only">Close</span>
            </Button>
          </DialogClose>
        </DialogHeader>
        <Separator className="bg-black shrink-0"/>
        <div className="p-4 overflow-y-auto">
          {children}
        </div>
      </DialogContent>
    </Dialog>
  );
}
