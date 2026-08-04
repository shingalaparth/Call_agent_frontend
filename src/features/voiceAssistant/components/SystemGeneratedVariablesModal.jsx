import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { useState } from "react";

const variables = [
  {
    id: "customerName",
    name: "Customer Name",
    value: "Anjali Sharma",
  },
  {
    id: "shortProductLine",
    name: "Short Product Line",
    value: "1 Saree",
  },
  {
    id: "longProductLine",
    name: "Long Product Line",
    value: "1 Grey Soft Kota Floral Print Saree",
  },
  {
    id: "shortProductDescription",
    name: "Short Product Description",
    value: "A floral print saree in soft Kota fabric",
  },
  {
    id: "longProductDescription",
    name: "Long Product Description",
    value:
      "A beautiful grey soft Kota floral print saree with a lightweight texture, elegant design, and vibrant floral motifs, perfect for festive and casual occasions",
  },
  {
    id: "appliedDiscount",
    name: "Applied Discount",
    value: "Ten percent off with code SAVE10",
  },
  {
    id: "additionalDiscount",
    name: "Additional Discount",
    value: "Extra fifteen percent off with code EXTRA15",
  },
  {
    id: "pincodeInWords",
    name: "Pincode In Words",
    value: "four zero zero zero zero one",
  },
  {
    id: "priceInWords",
    name: "Price In Words",
    value: "one thousand two hundred fifty rupees",
  },
  {
    id: "address",
    name: "Full Address",
    value: "Flat 4B, Palm Avenue, Sector 15, Mumbai, Maharashtra, 40001",
  },
  {
    id: "addressLine1",
    name: "Address Line 1",
    value: "Flat 4B, Palm Avenue, Near City Mall",
  },
  {
    id: "city",
    name: "City",
    value: "Mumbai",
  },
  {
    id: "state",
    name: "State",
    value: "Maharashtra",
  },
];

const SystemGeneratedVariablesModal = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Button lives INSIDE this component */}
      <Button variant="outline" onClick={() => setOpen(true)} className="w-fit">
        System Generated Variables
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-[95vw] !max-w-2xl mx-auto bg-card border border-border">
          <DialogHeader>
            <DialogTitle className="text-xl">
              System Generated Variables
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-3 max-h-[60vh] overflow-y-auto">
            {variables.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-4 p-3 rounded-md border border-border bg-muted"
              >
                <div>
                  <p className="font-medium text-sm text-foreground">
                    {`{{ ${item.id} }}`}
                  </p>
                  <p className="font-medium text-sm text-foreground mt-1">
                    Eg. {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default SystemGeneratedVariablesModal;
