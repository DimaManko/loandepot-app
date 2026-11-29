import plusIcon from '../../../assets/difference/plus-icon.svg';

export function DifferenceClickToShow() {
  return (
    <div className="flex items-stretch rounded-lg overflow-hidden bg-white">
      <div className="w-14 shrink-0 bg-brand-light flex items-center justify-center rounded-l-lg">
        <span className="text-brand-purple text-2xl font-['Mark'] font-black tracking-tight opacity-35 leading-none">
          ?
        </span>
      </div>
      <div className="flex-1 flex items-center justify-between px-4">
        <span className="font-['Roboto'] font-bold text-[13px] tracking-[2px] uppercase text-black">
          Click to show
        </span>
        <img src={plusIcon} alt="expand" className="w-7 h-7" />
      </div>
    </div>
  );
}
