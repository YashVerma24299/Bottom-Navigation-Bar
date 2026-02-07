import { Home, User, Heart, Plus, Bell } from "lucide-react";
import { useState } from "react";


export default function App() {
  const [active, setActive] = useState(0);

  const icons = [
    { component: Home, color: "#19F5FF" },
    { component: Heart, color: "#FF1D1D" },
    { component: Plus, color: "#8B5CF6" },
    { component: User, color: "#3B82F6" },
    { component: Bell, color: "#FBBF24" }
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center ">
      <div className="absolute h-[100px] w-[350px] bg-[#191919] rounded-3xl shadow-[0_1em_1em_rgba(0,0,0,0.2)] flex justify-around items-center p-4">

        {icons.map((item, index) => {
          const Icon = item.component;
          const isActive = active === index;

          return (
            <>
              <div className="relative flex justify-center">
                {isActive && (
                  <div
                    className="absolute -top-8 w-20 h-28 opacity-70"
                    style={{
                      background: "linear-gradient(to bottom, rgba(255,255,255,0.6) -50%, rgba(255,255,255,0) 70%)",
                      clipPath: "polygon(29% 0, 67% 0, 100% 100%, 0% 100%)"
                    }}
                  />
                )}

                {isActive && (
                  <div
                    className="absolute -top-9 w-14 border-t-[5px]"
                    style={{ borderColor: item.color }}
                  />
                )}

                <Icon
                  key={index}
                  size={32}
                  onClick={() => setActive(index)}
                  className="cursor-pointer transition duration-100"
                  color={isActive ? item.color : "gray"}
                />
              </div>

            </>
          );
        })}
      </div>
    </div>
  )
}