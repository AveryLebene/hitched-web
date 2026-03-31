import { useState } from "react";
import { Home, Compass, CalendarHeart, MessageSquare, Heart } from "lucide-react";

const navItems = [
  { id: "top", label: "Home", icon: Home },
  { id: "vision", label: "Vision", icon: Compass },
  { id: "community", label: "Events", icon: CalendarHeart },
  { id: "contact", label: "Contact", icon: MessageSquare },
];

const BottomNav = ({ onJoinClick }) => {
  const [activeSection, setActiveSection] = useState("top");

  const scrollTo = (id) => {
    setActiveSection(id);
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const offset = 20;
      const y = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 lg:hidden">
      <div className="flex items-center justify-around py-1.5 pb-[max(0.4rem,env(safe-area-inset-bottom))]">
        {navItems.map(({ id, label, icon: Icon }) => {
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-medium transition-colors ${
                isActive ? "text-olive-800" : "text-gray-400"
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.2 : 1.6} />
              {label}
            </button>
          );
        })}
        <button
          onClick={onJoinClick}
          className="flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-medium text-white"
        >
          <span className="w-9 h-9 rounded-full bg-gradient-to-br from-olive-700 to-sage-600 flex items-center justify-center shadow-lg -mt-3">
            <Heart className="w-4 h-4" strokeWidth={2.2} />
          </span>
          <span className="text-olive-800">Join</span>
        </button>
      </div>
    </nav>
  );
};

export default BottomNav;
