import Image from "next/image";

/** Horizontal lockup built from the real HAZTHINK wordmark and lotus. */
export default function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  const suffix = light ? "-light" : "";
  return (
    <span className={`logo ${className}`}>
      <Image className="logo-word" src={`/brand/wordmark${suffix}.png`} alt="HAZTHINK" sizes="150px" width={912} height={126} loading="eager" />
      <Image className="logo-lotus" src={light ? "/brand/lotus-light.png" : "/brand/lotus.svg"} sizes="54px" alt="" width={724} height={570} loading="eager" />
    </span>
  );
}
