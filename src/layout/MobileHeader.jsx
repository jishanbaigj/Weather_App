import { Menu, ShieldCheck } from "lucide-react";

function MobileHeader() {
  return (
    <nav className="flex w-full items-center justify-between rounded-[24px] bg-white/16 px-5 py-4 text-white shadow-xl shadow-sky-950/10 backdrop-blur-xl">
      <button className="grid h-9 w-9 place-items-center rounded-full bg-white/18" aria-label="Open menu">
        <Menu size={18} />
      </button>
      <h1 className="text-sm font-semibold tracking-[-0.01em]">Calicut, Kerala</h1>
      <button className="grid h-9 w-9 place-items-center rounded-full bg-white/18" aria-label="Open admin panel">
        <ShieldCheck size={18} />
      </button>
    </nav>
  );
}

export default MobileHeader;
