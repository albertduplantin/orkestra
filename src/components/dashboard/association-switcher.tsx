"use client";

import * as React from "react";
import { ChevronsUpDown, Check, PlusCircle } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type Association = {
  id: number;
  name: string;
  role: string;
};

interface AssociationSwitcherProps {
  associations: Association[];
}

export function AssociationSwitcher({ associations }: AssociationSwitcherProps) {
  const [open, setOpen] = React.useState(false);
  const [selectedAssociation, setSelectedAssociation] = React.useState<Association>(
    associations[0] || { id: 0, name: "No Association", role: "none" }
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          aria-label="Select an association"
          className="w-full justify-between"
        >
          <Avatar className="mr-2 h-5 w-5">
            <AvatarImage
              src={`https://avatar.vercel.sh/${selectedAssociation.name}.png`}
              alt={selectedAssociation.name}
            />
            <AvatarFallback>SC</AvatarFallback>
          </Avatar>
          {selectedAssociation.name}
          <ChevronsUpDown className="ml-auto h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandList>
            <CommandInput placeholder="Search association..." />
            <CommandEmpty>No association found.</CommandEmpty>
            <CommandGroup heading="Associations">
              {associations.map((association) => (
                <CommandItem
                  key={association.id}
                  onSelect={() => {
                    setSelectedAssociation(association);
                    setOpen(false);
                  }}
                  className="text-sm"
                >
                  <Avatar className="mr-2 h-5 w-5">
                    <AvatarImage
                      src={`https://avatar.vercel.sh/${association.name}.png`}
                      alt={association.name}
                    />
                    <AvatarFallback>SC</AvatarFallback>
                  </Avatar>
                  {association.name}
                  <Check
                    className={cn(
                      "ml-auto h-4 w-4",
                      selectedAssociation.id === association.id
                        ? "opacity-100"
                        : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
          <CommandSeparator />
          <CommandList>
            <CommandGroup>
              <CommandItem
                onSelect={() => {
                  setOpen(false);
                  // Trigger create modal
                }}
              >
                <PlusCircle className="mr-2 h-5 w-5" />
                Create Association
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}