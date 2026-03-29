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
import { AlertTriangle } from "lucide-react";
import { toast } from "sonner";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const Content = ({ onClose }: { onClose: () => void }) => (
  <div className="space-y-6 px-1">
    <div className="flex flex-col items-center gap-3 pt-2">
      <div className="w-14 h-14 rounded-full bg-destructive/10 flex items-center justify-center">
        <AlertTriangle className="w-7 h-7 text-destructive" />
      </div>
      <p className="text-sm text-muted-foreground text-center max-w-[280px]">
        This action is permanent. All your data, linked banks, and transaction
        history will be deleted.
      </p>
    </div>
    <div className="flex flex-col gap-3">
      <Button
        variant="destructive"
        className="w-full h-12 rounded-xl"
        onClick={() => {
          toast.success("Account deletion requested");
          onClose();
        }}
      >
        Delete Account
      </Button>
      <Button
        variant="outline"
        className="w-full h-12 rounded-xl"
        onClick={onClose}
      >
        Cancel
      </Button>
    </div>
  </div>
);

const DeleteAccountSheet = ({ open, onOpenChange }: Props) => {
  const mobile = useIsMobile();

  if (mobile) {
    return (
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent className="px-6 pb-8">
          <DrawerHeader className="text-center">
            <DrawerTitle>Delete Account</DrawerTitle>
            <DrawerDescription>Are you sure?</DrawerDescription>
          </DrawerHeader>
          <Content onClose={() => onOpenChange(false)} />
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-[440px]">
        <SheetHeader>
          <SheetTitle>Delete Account</SheetTitle>
          <SheetDescription>Are you sure?</SheetDescription>
        </SheetHeader>
        <div className="mt-6">
          <Content onClose={() => onOpenChange(false)} />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default DeleteAccountSheet;
