import officePhoto from '../../../assets/difference/office-photo.png';

export function DifferenceMedia() {
  return (
    <div className="relative flex-1 overflow-hidden">
      <img
        src={officePhoto}
        alt="Loan officers working together"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
    </div>
  );
}
