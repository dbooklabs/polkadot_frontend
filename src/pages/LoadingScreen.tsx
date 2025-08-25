import logo from "@/../public/nomo-logo-black.png";

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-8">
        <img 
          src={logo} 
          alt="nomo Logo" 
          className="w-32 h-12 animate-[float_2s_ease-in-out_infinite]"
        />
      </div>
    </div>
  );
}