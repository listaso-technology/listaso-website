/** Apply the Sami wordmark casing and styling inside editorial copy. */
export function SamiBrandText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(Sami AI Assistant|SAMI AI Assistant|Sami|SAMI)/g).map((part, index) =>
        /^(?:SAMI|Sami)(?: AI Assistant)?$/.test(part) ? (
          <span className="samiBrandName" key={`${part}-${index}`}>
            {part.replace(/^SAMI/, "Sami")}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}
