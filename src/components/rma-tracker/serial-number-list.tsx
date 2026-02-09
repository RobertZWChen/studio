"use client";

import { useState, useRef, useEffect } from "react";
import type { Product } from "@/lib/rma-data";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface SerialNumberListProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  selectedProductId: string;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export function SerialNumberList({ products, onSelectProduct, selectedProductId, isCollapsed, onToggleCollapse }: SerialNumberListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [showNotFound, setShowNotFound] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const listRefs = useRef<Record<string, HTMLTableRowElement | null>>({});

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm) return;
    
    const foundProduct = products.find(p => p.sn.toLowerCase() === searchTerm.toLowerCase());
    if (foundProduct) {
      onSelectProduct(foundProduct);
      const rowElement = listRefs.current[foundProduct.productSN];
      rowElement?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setShowNotFound(false);
    } else {
      setShowNotFound(true);
    }
  };

  useEffect(() => {
    if (showNotFound) {
      const timer = setTimeout(() => setShowNotFound(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showNotFound]);

  if (isCollapsed) {
    return (
      <div className="border-heavy rounded-lg bg-card p-2 flex justify-center items-start">
        <Button onClick={onToggleCollapse} variant="ghost" size="icon" className="h-7 w-7">
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>
    );
  }

  return (
    <div className="border-heavy rounded-lg bg-card flex flex-col h-[60vh] lg:h-auto">
      <div className="flex items-center p-3 border-b-2 border-black">
        <h2 className="text-xl font-bold flex-grow">Serial No.</h2>
         <Button onClick={onToggleCollapse} variant="ghost" size="icon" className="h-7 w-7">
          <ChevronLeft className="h-5 w-5" />
        </Button>
      </div>
      <div className="p-2 border-b-2 border-black">
        <form onSubmit={handleSearch}>
            <div className="relative">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search SN and press Enter"
                    className="pl-8"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </form>
      </div>
      <div className="relative flex-grow min-h-0">
        <ScrollArea className="h-full" ref={scrollContainerRef}>
            <Table>
                <TableHeader className="sticky top-0 bg-card z-10">
                    <TableRow>
                        <TableHead>SN</TableHead>
                        <TableHead>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {products.map((product) => (
                        <TableRow
                            key={product.id}
                            ref={el => listRefs.current[product.productSN] = el}
                            className={cn("cursor-pointer", { "bg-accent/50 hover:bg-accent/60": product.productSN === selectedProductId })}
                            onClick={() => onSelectProduct(product)}
                        >
                            <TableCell className="font-medium">{product.sn}</TableCell>
                            <TableCell>{product.status}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </ScrollArea>
        {showNotFound && (
            <Card className="absolute top-4 right-4 p-2 shadow-lg z-20 w-48 bg-background border-heavy">
              <CardHeader className="p-0 flex flex-row items-center justify-between">
                <CardTitle className="text-base font-bold">Info</CardTitle>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setShowNotFound(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent className="p-0 pt-2 text-sm">
                <p>查無資訊</p>
              </CardContent>
            </Card>
          )}
      </div>
    </div>
  );
}
