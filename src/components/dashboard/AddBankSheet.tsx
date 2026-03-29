import { useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from "@/components/ui/drawer";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Building2, Hash, Globe, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const FormContent = ({ onClose }: { onClose: () => void }) => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    bankName: "",
    accountNumber: "",
    country: "",
    accountName: "",
  });
  const valid =
    form.bankName && form.accountNumber && form.country && form.accountName;

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Bank account added successfully");
      onClose();
    }, 1500);
  };

  const fields = [
    {
      key: "bankName",
      label: "Bank Name",
      icon: Building2,
      placeholder: "e.g. Chase Bank",
      iconClass:
        "border-sky-500/35 bg-sky-500/15 text-sky-600 dark:text-sky-400",
    },
    {
      key: "accountNumber",
      label: "Account Number",
      icon: Hash,
      placeholder: "e.g. 0123456789",
      iconClass:
        "border-emerald-500/35 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    },
    {
      key: "accountName",
      label: "Account Name",
      icon: User,
      placeholder: "e.g. John Doe",
      iconClass:
        "border-violet-500/35 bg-violet-500/15 text-violet-600 dark:text-violet-400",
    },
    {
      key: "country",
      label: "Country",
      icon: Globe,
      placeholder: "e.g. United States",
      iconClass:
        "border-amber-500/35 bg-amber-500/15 text-amber-700 dark:text-amber-400",
    },
  ] as const;

  return (
    <div className="space-y-5 px-1">
      <fieldset
        disabled={loading}
        className="space-y-5 border-0 p-0 min-w-0"
      >
        {fields.map(
          ({ key, label, icon: Icon, placeholder, iconClass }) => (
            <div key={key} className="space-y-2">
              <Label className="text-sm font-medium text-foreground">
                {label}
              </Label>
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border shadow-sm",
                    iconClass
                  )}
                  aria-hidden
                >
                  <Icon className="w-5 h-5" strokeWidth={2.25} />
                </div>
                <Input
                  className="auth-input min-w-0 flex-1"
                  placeholder={placeholder}
                  value={form[key]}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, [key]: e.target.value }))
                  }
                  disabled={loading}
                />
              </div>
            </div>
          )
        )}
      </fieldset>
      <Button
        className="w-full h-12 rounded-xl mt-2"
        disabled={!valid || loading}
        onClick={handleSubmit}
      >
        {loading ? "Adding..." : "Add Bank Account"}
      </Button>
    </div>
  );
};

const AddBankSheet = ({ open, onOpenChange }: Props) => {
  const mobile = useIsMobile();

  if (mobile) {
    return (
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent className="px-6 pb-8">
          <DrawerHeader className="text-center">
            <DrawerTitle>Add Bank Account</DrawerTitle>
            <DrawerDescription>Link a new bank account</DrawerDescription>
          </DrawerHeader>
          <FormContent onClose={() => onOpenChange(false)} />
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-[440px]">
        <SheetHeader>
          <SheetTitle>Add Bank Account</SheetTitle>
          <SheetDescription>Link a new bank account</SheetDescription>
        </SheetHeader>
        <div className="mt-6">
          <FormContent onClose={() => onOpenChange(false)} />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default AddBankSheet;
