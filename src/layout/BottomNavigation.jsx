import { CirclePlus, CloudSun, Globe2, Heart, Home } from "lucide-react";

function BottomNavigation() {
  return (
    <div className="fixed bottom-5 left-1/2 z-50 w-[91%] max-w-[392px] -translate-x-1/2 rounded-[25px] bg-white px-3 py-2.5 shadow-[0_14px_34px_rgba(66,111,199,0.22)] md:max-w-2xl lg:max-w-4xl">
      <div className="flex items-center justify-between text-[#1c2430]">
        <button className="flex min-w-[48px] flex-col items-center gap-1 text-[9px] font-semibold text-[#4f8ff5]">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#eaf2ff]">
            <Home size={17} fill="currentColor" />
          </span>
          Home
        </button>
        <button className="flex min-w-[48px] flex-col items-center gap-1 text-[9px] font-medium text-[#6f7b8c]">
          <CloudSun size={17} />
          Forecast
        </button>
        <button className="flex min-w-[48px] flex-col items-center gap-1 text-[9px] font-medium text-[#6f7b8c]">
          <Globe2 size={17} />
          Map
        </button>
        <button className="-my-5 grid h-[54px] w-[54px] place-items-center rounded-full bg-[#4d86f7] text-white shadow-[0_10px_22px_rgba(77,134,247,0.45)]" aria-label="Add city">
          <CirclePlus size={28} strokeWidth={1.7} />
        </button>
        <button className="flex min-w-[48px] flex-col items-center gap-1 text-[9px] font-medium text-[#6f7b8c]">
          <Heart size={17} />
          Favorites
        </button>
      </div>
    </div>
  );
}

export default BottomNavigation;
