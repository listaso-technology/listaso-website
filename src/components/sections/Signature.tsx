import type { SignatureText } from "@/content/home/en";
import { SamiBrandText } from "./product/sami/SamiBrandText";

/**
 * Shared heading emphasis: the opening words use bold and the rest regular.
 * Main titles never use italic; see brand-foundations.md.
 */
export function Signature({ text, lineBreak = false }: { text: SignatureText; lineBreak?: boolean }) {
  return (
    <>
      <span className="font-bold"><SamiBrandText text={text.emphasis} /></span>
      {text.rest ? (
        <>
          {lineBreak ? <br /> : " "}
          <SamiBrandText text={text.rest} />
        </>
      ) : null}
    </>
  );
}
