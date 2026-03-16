export function Stats() {
  return (
    <section className="w-full py-4 relative z-10 bg-transparent">
    <div className="container mx-auto px-6 md:px-12 flex justify-end relative">
      {/* Stats Container - Placed Even Higher */}
      <div className="w-full max-w-lg md:max-w-2xl flex justify-end mt-[-120px]">
        <div className="flex justify-between items-center gap-6 p-5 rounded-xl bg-custom-darker bg-opacity-50 backdrop-blur-sm border border-gray-700">
          {/* Stats Items */}
          {[
            { label: "Users", value: "436" },
            { label: "Hospitals", value: "10" },
            { label: "Premiums", value: "206" },
            { label: "International Users", value: "8" },
          ].map((stat, index) => (
            <div key={index} className="text-center px-3">
              <p className="text-gray-400 text-xs mb-1">{stat.label}</p>
              <p className="text-xl md:text-2xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
  
      {/* Huge Fixed Glowing Ellipse - Now Clipped */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 blur-3xl w-[500px] h-[100px] bg-custom-teal opacity-40 rounded-full overflow-hidden z-[-1]"></div>
    </div>
  </section>
  
  


  )
}

