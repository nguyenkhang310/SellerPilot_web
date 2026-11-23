import type { ReactNode } from "react";

/** Black-titanium iPhone sized by its own width (inner parts use container units). */
export function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`sp-phone ${className}`}>
      <div className="sp-phone__body">
        <span className="sp-phone__btn sp-phone__btn--silent" aria-hidden="true" />
        <span className="sp-phone__btn sp-phone__btn--up" aria-hidden="true" />
        <span className="sp-phone__btn sp-phone__btn--down" aria-hidden="true" />
        <span className="sp-phone__btn sp-phone__btn--power" aria-hidden="true" />
        <div className="sp-phone__bezel">
          <div className="sp-phone__screen">{children}</div>
        </div>
      </div>
    </div>
  );
}

/** Laptop with a lid that can hinge open (rotation driven from CSS). */
export function Laptop({ children }: { children: ReactNode }) {
  return (
    <div className="sp-laptop">
      <div className="sp-laptop__lid">
        <span className="sp-laptop__camera" aria-hidden="true" />
        <div className="sp-laptop__screen">{children}</div>
      </div>
      <div className="sp-laptop__base" aria-hidden="true">
        <span />
      </div>
    </div>
  );
}

export function SellerPilotLogo({ className = "" }: { className?: string }) {
  return (
    <img
      className={className}
      src="/assets/sellerpilot-logo.png"
      alt="SellerPilot"
      width="256"
      height="256"
    />
  );
}
