import { Bars3Icon } from "@heroicons/react/24/outline";
export default function Hamburger() {
  return (
    <div className="rounded-sm bg-[#F9F9F9] p-2 transition-colors duration-200 hover:bg-gray-800">
      <Bars3Icon className="h-6 w-6 text-gray-700 hover:text-white" />
    </div>
  );
}
