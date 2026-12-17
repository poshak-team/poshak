/* Visual radio indicator. The real <input type="radio"> lives next to it (sr-only). */
export default function RadioMark({ checked }) {
  return checked ? (
    <span
      aria-hidden="true"
      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-black"
    >
      <span className="h-[10px] w-[10px] rounded-full bg-black" />
    </span>
  ) : (
    <span aria-hidden="true" className="h-5 w-5 shrink-0 rounded-full border-[3px] border-white bg-[#E5E7EB]" />
  );
}
