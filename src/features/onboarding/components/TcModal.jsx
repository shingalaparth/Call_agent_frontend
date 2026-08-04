import { useEffect, useRef, useState } from "react";
import { Button } from "@/shared/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/shared/ui/dialog";
import { ArrowDown } from "lucide-react";
import { TC_SECTIONS } from "@/features/onboarding/utils/constants";

const TcModal = ({ isOpen, onClose, onAccept }) => {
  const bodyRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setScrolled(false);
      setChecked(false);
      setTimeout(() => { if (bodyRef.current) bodyRef.current.scrollTop = 0; }, 50);
    }
  }, [isOpen]);

  const handleScroll = () => {
    const el = bodyRef.current;
    if (!el) return;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 50) setScrolled(true);
  };

  const handleAccept = () => {
    if (!checked) return;
    onAccept();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="!max-w-4xl max-h-[85vh] flex flex-col p-0">

        <DialogTitle className="px-6 pt-5 pb-4 border-b border-border text-[15px] font-bold shrink-0">
          Service Agreement &middot; Mirai Minds LLP
        </DialogTitle>

        {/* Scrollable document */}
        <div
          ref={bodyRef}
          onScroll={handleScroll}
          className="overflow-y-auto px-8 py-6 flex-1"
        >
          {/* Title */}
          <h2 className="text-[16px] font-extrabold text-foreground uppercase text-center tracking-tight mb-1">
            Service Agreement
          </h2>
          <p className="text-[12px] text-muted-foreground text-center mb-6">
            Effective as of the date of account creation (&ldquo;Effective Date&rdquo;)
          </p>

          {/* Party blocks */}
          <div className="bg-muted rounded-lg p-4 mb-3 text-[12.5px] leading-relaxed text-foreground">
            <p className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground mb-1.5">
              Service Provider &mdash; First Part
            </p>
            <p>
              <strong>MIRAI MINDS LLP</strong> (<strong>LLPIN</strong>: ACC-6657), a limited liability
              partnership registered in India under the Limited Liability Partnership Act, 2008, having
              its office at 906, Sarthana Business Hub, Sham Nagar, Sarthana Jakat Naka, Nirmal Nagar
              Society, Nana Varachha, Surat, Gujarat 395013, India, (hereinafter referred to as{" "}
              &ldquo;<strong>Service Provider</strong>&rdquo;) of the <strong>FIRST PART</strong>
            </p>
          </div>

          <div className="bg-muted rounded-lg p-4 mb-4 text-[12.5px] leading-relaxed text-foreground">
            <p className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground mb-1.5">
              Client &mdash; Other Part
            </p>
            <p>
              The merchant entity that accepted this Agreement during the onboarding process, as
              identified by the account registration details provided at sign-up, (hereinafter referred
              to as &ldquo;<strong>Client</strong>&rdquo;) of the <strong>OTHER PART</strong>
            </p>
          </div>

          <p className="text-[12.5px] text-muted-foreground leading-relaxed mb-5">
            Each of the Service Provider and the Client are referred to individually as a{" "}
            &ldquo;<strong className="text-foreground">Party</strong>&rdquo; and collectively as the{" "}
            &ldquo;<strong className="text-foreground">Parties</strong>&rdquo;.
          </p>

          <hr className="border-border mb-5" />

          {/* Whereas */}
          <div className="mb-5 text-[12.5px] text-muted-foreground leading-relaxed">
            <p className="font-bold text-foreground uppercase text-[12px] tracking-wide mb-2">Whereas:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>
                The Service Provider is engaged in the business of designing, developing and providing
                artificial intelligence-based products and solutions, including AI-powered voicebots,
                chatbots and related AI voice and conversational solutions.
              </li>
              <li>
                The Client desires to engage the Service Provider for certain AI-enabled solutions, and
                the Service Provider agrees to provide such services in accordance with the terms of this
                Agreement.
              </li>
            </ol>
          </div>

          <p className="text-[12.5px] text-foreground font-semibold text-center border-y border-border py-3 mb-6">
            NOW THEREFORE in consideration of the foregoing and the mutual covenants contained herein,
            the Parties agree as follows:
          </p>

          {/* Sections from constants */}
          {TC_SECTIONS.map((section) => (
            <div key={section.num} className="mb-6">
              <p className="text-[13.5px] font-extrabold text-foreground mb-2 pb-1.5 border-b-2 border-foreground">
                {section.num}. {section.title}
              </p>

              {section.clauses.map((clause, i) => (
                <div key={i} className="flex gap-3 mb-2 text-[12.5px] text-muted-foreground leading-relaxed">
                  {clause.n && (
                    <span className="shrink-0 font-semibold text-foreground min-w-[36px]">
                      {clause.n}
                    </span>
                  )}
                  <div className={clause.n ? "" : "pl-0"}>
                    {clause.boldLabel && (
                      <strong className="text-foreground">{clause.boldLabel} </strong>
                    )}
                    {clause.text}
                    {clause.list && (
                      <ul className="list-disc pl-5 mt-1.5 space-y-1">
                        {clause.list.map((item, j) => (
                          <li key={j}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ))}

          <hr className="border-border my-4" />
          <p className="text-[11px] text-muted-foreground text-center pb-2">
            By accepting this Agreement you agree to be bound by all terms herein.
          </p>
        </div>

        {/* Sticky footer */}
        <div className="shrink-0 border-t border-border px-6 py-3 flex items-center gap-4">
          <label
            className={`flex items-center gap-2 flex-1 text-[13px] select-none transition-colors ${
              scrolled ? "text-foreground cursor-pointer" : "text-muted-foreground cursor-not-allowed"
            }`}
          >
            <input
              type="checkbox"
              checked={checked}
              disabled={!scrolled}
              onChange={(e) => setChecked(e.target.checked)}
              className="w-4 h-4 accent-foreground shrink-0"
            />
            I have read and agree to the Service Agreement
          </label>

          {!scrolled && (
            <span className="text-[11px] text-muted-foreground flex items-center gap-1 shrink-0">
              <ArrowDown className="w-3 h-3" /> Scroll to read
            </span>
          )}

          <Button size="sm" disabled={!checked} onClick={handleAccept} className="shrink-0">
            Accept
          </Button>
        </div>

      </DialogContent>
    </Dialog>
  );
};

export default TcModal;
