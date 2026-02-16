export default function Home() {
  return (
    <div className="bg-gray-200 min-h-screen flex items-center justify-center gap-10">
      {/* DARK CARD */}
      <article className="w-80 bg-black text-white rounded-3xl p-5 shadow-xl">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1534447677768-be436bb09401"
            className="w-full h-32 object-cover rounded-2xl"
            alt="Background"
          />
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            className="w-16 h-16 rounded-full border-4 border-black absolute -bottom-8 left-5"
            alt="Profile"
          />
        </div>
        <div className="mt-10">
          <h2 className="text-xl font-semibold">Liam O'Connor</h2>
          <p className="text-gray-400 text-sm mb-4">Visual Artist</p>
          <div className="flex justify-between mb-6 text-sm">
            {/* Star */}
            <div className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>
              <div>
                <p className="font-semibold">5.0</p>
                <p className="text-gray-400 text-xs">Rating</p>
              </div>
            </div>
            {/* Flag */}
            <div className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-flag-icon lucide-flag"><path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/></svg>
              <div>
                <p className="font-semibold">$99</p>
                <p className="text-gray-400 text-xs">hours</p>
              </div>
            </div>
            {/* Clock */}
            <div className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-clock3-icon lucide-clock-3"><path d="M12 6v6h4"/><circle cx="12" cy="12" r="10"/></svg>
              <div>
                <p className="font-semibold">12</p>
                <p className="text-gray-400 text-xs">Month</p>
              </div>
            </div>
          </div>
          <button className="w-full bg-blue-500 hover:bg-blue-600 py-2 rounded-full font-medium">
            Get In Touch
          </button>
        </div>
      </article>

      {/* LIGHT CARD */}
      <article className="w-80 bg-white text-gray-800 rounded-3xl p-5 shadow-xl">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1557682250-33bd709cbe85"
            className="w-full h-32 object-cover rounded-2xl"
            alt="Background"
          />
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            className="w-16 h-16 rounded-full border-4 border-white absolute -bottom-8 left-5"
            alt="Profile"
          />
        </div>
        <div className="mt-10">
          <h2 className="text-xl font-semibold">Alex Turner</h2>
          <p className="text-gray-500 text-sm mb-4">Creative Director</p>
          <div className="flex justify-between mb-6 text-sm">
            {/* Star */}
            <div className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>
              <div>
                <p className="font-semibold">5.0</p>
                <p className="text-gray-500 text-xs">Rating</p>
              </div>
            </div>
            {/* Flag */}
            <div className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-flag-icon lucide-flag"><path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/></svg>
              <div>
                <p className="font-semibold">$150</p>
                <p className="text-gray-500 text-xs">hours</p>
              </div>
            </div>
            {/* Clock */}
            <div className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-clock3-icon lucide-clock-3"><path d="M12 6v6h4"/><circle cx="12" cy="12" r="10"/></svg>
              <div>
                <p className="font-semibold">24</p>
                <p className="text-gray-500 text-xs">Month</p>
              </div>
            </div>
          </div>
          <button className="w-full border border-gray-300 py-2 rounded-full font-medium hover:bg-gray-100">
            Get In Touch
          </button>
        </div>
      </article>
    </div>
  );
}
