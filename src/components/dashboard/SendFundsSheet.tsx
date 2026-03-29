import { useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Loader2, DollarSign, UserRound, FileText } from "lucide-react";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SendForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const [amount, setAmount] = useState("");
  const [recipient, setRecipient] = useState("");
  const [reference, setReference] = useState("");
  const [loading, setLoading] = useState(false);

  const isValid =
    amount && parseFloat(amount) > 0 && recipient.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Funds sent successfully", {
        description: `$${amount} sent to ${recipient}`,
      });
      onSuccess();
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-5">
      <fieldset disabled={loading} className="space-y-5">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Amount</label>
          <div className="flex items-center gap-3">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/15 text-emerald-600 shadow-sm dark:text-emerald-400"
              aria-hidden
            >
              <DollarSign className="w-5 h-5" strokeWidth={2.25} />
            </div>
            <Input
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="auth-input min-w-0 flex-1"
              min="0"
              step="0.01"
              disabled={loading}
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Recipient Username
          </label>
          <div className="flex items-center gap-3">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-500/35 bg-sky-500/15 text-sky-600 shadow-sm dark:text-sky-400"
              aria-hidden
            >
              <UserRound className="w-5 h-5" strokeWidth={2.25} />
            </div>
            <Input
              placeholder="Enter username"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="auth-input min-w-0 flex-1"
              disabled={loading}
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Reference (optional)
          </label>
          <div className="flex items-center gap-3">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-500/35 bg-violet-500/15 text-violet-600 shadow-sm dark:text-violet-400"
              aria-hidden
            >
              <FileText className="w-5 h-5" strokeWidth={2.25} />
            </div>
            <Input
              placeholder="What's this for?"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              className="auth-input min-w-0 flex-1"
              disabled={loading}
            />
          </div>
        </div>
      </fieldset>
      <Button
        type="submit"
        className="w-full h-12 rounded-xl"
        disabled={!isValid || loading}
      >
        {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
        Send Funds
      </Button>
    </form>
  );
};

const SendFundsSheet = ({ open, onOpenChange }: Props) => {
  const isMobile = useIsMobile();
  const handleSuccess = () => onOpenChange(false);

  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Send Funds</DrawerTitle>
          </DrawerHeader>
          <SendForm onSuccess={handleSuccess} />
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-[440px] sm:max-w-[440px]">
        <SheetHeader>
          <SheetTitle>Send Funds</SheetTitle>
        </SheetHeader>
        <SendForm onSuccess={handleSuccess} />
      </SheetContent>
    </Sheet>
  );
};

export default SendFundsSheet;
