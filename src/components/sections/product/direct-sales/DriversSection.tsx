import { EditorialVideo } from "@/components/media/EditorialVideo";
import { dsdDriversClip } from "@/content/media/direct-sales";
import { drivers } from "@/content/products/direct-sales";
import { PrintedReceipt } from "../PrintedReceipt";
import { ColorBand } from "../../variants/ColorBand";

/**
 * "Built for your drivers" on the brand band: the copy breathes on the left;
 * on the right one composition pairs the delivery clip with the invoice
 * printed at the store, overlapping so they read as one moment. Mobile: the
 * clip, then the receipt rising over its lower edge.
 */
export function DriversSection() {
  return (
    <ColorBand
      id="drivers-title"
      copy={drivers}
      aside={
        <div data-reveal="fade" className="flex flex-col gap-5 border-t border-line-subtle pt-8">
          <h3 className="text-h4 font-semibold text-fg-heading">{drivers.benefitsTitle}</h3>
          <ul className="grid gap-4">
            {drivers.benefits.map((benefit) => (
              <li key={benefit.emphasis} className="text-body text-fg-default">
                <strong>{benefit.emphasis}</strong> {benefit.text}
              </li>
            ))}
          </ul>
        </div>
      }
      visual={
        <div className="relative mx-auto flex w-full max-w-md flex-col items-center sm:block sm:max-w-2xl sm:py-8">
          <div className="relative aspect-[4/5] w-[min(85%,18rem)] overflow-hidden rounded-xl bg-surface-band shadow-e3 sm:w-[58%]">
            <EditorialVideo clip={dsdDriversClip} />
          </div>
          <div className="relative z-10 -mt-20 w-[88%] sm:absolute sm:top-1/2 sm:right-0 sm:mt-0 sm:w-[50%] sm:-translate-y-1/2">
            <PrintedReceipt className="w-full lg:justify-center" />
          </div>
        </div>
      }
    />
  );
}
