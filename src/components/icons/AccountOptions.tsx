import accountOptionsIcon from "../../assets/Buttons/Icon.png";

export default function AccountOptions() {
    return (
        <div className="rounded-md px-[11.83px] py-[9.33px] transition-colors duration-200 hover:bg-[#F9F9F9] active:bg-[#ECEDF0]">
            <img 
                src={accountOptionsIcon} 
                alt="Account Options" 
                className="h-[13.33px] w-[8.33px] text-gray-700" 
            />
        </div>
    );
}