export function DifferenceColumnHeader({ prefix, highlightedWord }) {
  return (
    <div className="bg-white rounded-lg px-5 py-4 shadow-sm">
      <p className="font-['Mark'] font-black text-[24px] leading-[34px] tracking-[-0.48px] text-black">
        How loan officer
        <br />
        <span className="text-black">{prefix} </span>
        <span className="text-brand-purple underline">{highlightedWord}</span>
      </p>
    </div>
  );
}
