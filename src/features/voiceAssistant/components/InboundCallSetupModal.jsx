import ShowToolTip from "@/shared/components/ShowToolTip";
import { Button } from "@/shared/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/shared/ui/dialog";
import { Separator } from "@/shared/ui/separator";

import { Phone, PhoneForwarded, PhoneOff } from "lucide-react";
import QRCode from "react-qr-code";

const InboundCallSetupModal = ({
    isOpen,
    onClose,
    phoneNumber,
    copyNumber,
}) => {
    if (!isOpen || !phoneNumber) return null;

    // GSM standard forwarding codes (can be made dynamic later)
    const startForwardCode = `tel:%2A%2A21%2A%2B${phoneNumber.replace(
        /\+/g,
        "",
    )}%23`;
    const stopForwardCode = `tel:%23%2321%23`;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="!max-w-xs md:!max-w-lg mx-auto bg-card backdrop-blur-sm border border-border text-foreground max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Setup Inbound Call Forwarding</DialogTitle>

                    <DialogDescription>
                        <ShowToolTip tooltipContent="Copy Assistant Number">
                            <Button
                                onClick={copyNumber}
                                variant="outline"
                                className="h-6 px-2 xl:px-3 text-xs sm:text-sm select-none rounded-full"
                            >
                                <Phone />
                                {phoneNumber}
                            </Button>
                        </ShowToolTip>
                    </DialogDescription>
                </DialogHeader>
                <div className="flex flex-col md:flex-row gap-4 md:gap-0">
                    {/* START FORWARDING */}
                    <div className="space-y-1 flex-1 min-w-0 text-center">
                        <div className="flex items-center justify-center gap-2 font-medium text-sm md:text-base">
                            <PhoneForwarded className="w-4 h-4" />
                            Start Forwarding Calls
                        </div>

                        <div className="bg-black dark:bg-white p-2 md:p-3 inline-block rounded-lg">
                            <QRCode
                                value={startForwardCode}
                                size={120}
                                className="md:!w-[170px] md:!h-[170px]"
                            />
                        </div>

                        <p className="text-xs md:text-sm text-muted-foreground whitespace-normal break-words px-2">
                            Scan this QR from your mobile to forward incoming
                            calls to this assistant
                        </p>
                    </div>

                    {/* STOP FORWARDING */}
                    <div className="space-y-1 flex-1 min-w-0 text-center">
                        <div className="flex items-center justify-center gap-2 font-medium text-sm md:text-base">
                            <PhoneOff className="w-4 h-4" />
                            Stop Forwarding Calls
                        </div>

                        <div className="bg-black dark:bg-white p-2 md:p-3 inline-block rounded-lg">
                            <QRCode
                                value={stopForwardCode}
                                size={120}
                                className="md:!w-[170px] md:!h-[170px]"
                            />
                        </div>

                        <p className="text-xs md:text-sm text-muted-foreground whitespace-normal break-words px-2">
                            Scan to disable call forwarding on your mobile
                        </p>
                    </div>
                </div>
                <Separator />
                <p className="text-xs md:text-sm text-muted-foreground text-center px-2 leading-relaxed">
                    If scanning doesn’t work, open your phone{" "}
                    <span className="font-medium">Settings</span> → search{" "}
                    <span className="font-medium">Call Forwarding</span> →
                    enable forwarding and add{" "}
                    <span className="font-mono font-medium">
                        +{phoneNumber.replace(/\+/g, "")}
                    </span>
                </p>
            </DialogContent>
        </Dialog>
    );
};

export default InboundCallSetupModal;
