import { Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";

const SettingsDropdown = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/settings")}
      className="p-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
      aria-label="Settings"
    >
      <Settings className="w-5 h-5 text-white/70" strokeWidth={1.8} />
    </button>
  );
};

export default SettingsDropdown;
