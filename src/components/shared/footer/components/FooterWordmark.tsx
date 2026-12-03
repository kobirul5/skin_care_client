import Image from "next/image";

export default function FooterWordmark() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto mt-10 w-full max-w-7xl select-none px-4 sm:px-8 lg:px-10"
    >
      <Image
        src="/images/footer/dermea.png"
        alt="DERMÉA"
        width={1383}
        height={364}
        className="h-auto w-full object-contain"
      />
    </div>
  );
}
