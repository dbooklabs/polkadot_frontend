interface NavItemProps {
  icon: string;
  title: string;
  isActive: boolean;
  onClick?: () => void;
}

export default function NavItem({ icon, title, isActive, onClick }: NavItemProps) {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-2.5 rounded-md px-3 py-2 transition-colors transition-transform duration-200 mb-4
        ${onClick ? "cursor-pointer md:cursor-default active:scale-95 md:active:scale-100" : "cursor-default"} 
        ${isActive ? "bg-[#F9F9F9] text-gray-800" : ""}`}
    >
      <img src={icon} alt={`${title} icon`} className="h-5 w-5" />
      <p className="text-[16px] leading-6 font-semibold text-[#252B37]">
        {title}
      </p>
    </div>
  );
}
