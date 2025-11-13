import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { XCircle } from "lucide-react";

interface PaymentFailurePopupProps {
  open: boolean;
  onRetry: () => void;
  onClose: () => void;
}

export default function PaymentFailurePopup({ open, onRetry, onClose }: PaymentFailurePopupProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md border-0 shadow-2xl">
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <div className="mb-6 relative">
            <div className="absolute inset-0 bg-destructive/20 rounded-full animate-ping"></div>
            <div className="relative bg-destructive/10 p-4 rounded-full">
              <XCircle className="h-20 w-20 text-destructive" />
            </div>
          </div>
          
          <h2 className="text-2xl font-bold mb-2">Oops! Payment Didn't Go Through</h2>
          <p className="text-muted-foreground mb-6">
            Your payment could not be processed. Please try again.
          </p>
          
          <div className="bg-secondary/50 rounded-lg p-4 w-full mb-6">
            <p className="text-sm text-muted-foreground">
              Please check your payment details and try again
            </p>
          </div>
          
          <div className="flex gap-3 w-full">
            <Button
              variant="outline"
              className="flex-1"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              className="flex-1 bg-gradient-to-r from-primary to-accent"
              onClick={onRetry}
            >
              Retry Payment
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
