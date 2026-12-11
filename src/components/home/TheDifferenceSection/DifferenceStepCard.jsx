export function DifferenceStepCard({ number, title, description }) {
  return (
    <div className="flex items-stretch rounded-lg overflow-hidden bg-white">
      <div className="w-14 shrink-0 bg-brand-light flex items-center justify-center rounded-l-lg">
        <span className="text-brand-purple text-2xl font-['Mark'] font-black tracking-tight opacity-35 leading-none">
          {number}
        </span>
      </div>
      <div className="flex-1 px-4 py-3">
        <p className="font-['Roboto'] font-black text-[14px] leading-5 tracking-[-0.28px] text-black">
          {title}
          <br />
          {description}
        </p>
      </div>
    </div>
  );
}
