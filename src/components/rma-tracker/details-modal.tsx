"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "../ui/button";
import { X } from "lucide-react";

interface DetailsModalProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  title: string;
  children: React.ReactNode;
}

export function DetailsModal({ isOpen, setIsOpen, title, children }: DetailsModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[600px] border-heavy rounded-lg">
        <DialogHeader>
          <DialogTitle className="text-xl">{title}</DialogTitle>
           <DialogClose asChild>
             <Button variant="ghost" size="icon" className="absolute right-4 top-4 h-8 w-8">
              <X className="h-5 w-5" />
              <span className="sr-only">Close</span>
            </Button>
          </DialogClose>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh] pr-4">
          {children}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
