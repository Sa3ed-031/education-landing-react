import { HomeIcon } from "lucide-react";

const Logo = () => {
  return (
    <div className="flex items-center gap-2">
      <div className="p-2 rounded-lg bg-blue-500">
        <HomeIcon className="w-6 h-6 text-white" />
      </div>
      <span className="text-2xl font-bold">Al-Noor Institute</span>
    </div>
  );
};

export default Logo;
