import Link from "next/link";

export default function Navbar() {
  return (
    <div className="w-full flex items-center justify-center gap-4 p-4 bg-boxBg">
      <Link href={"/ar"}>عربى</Link>
      <Link href={"/en"}>English</Link>
    </div>
  );
}
