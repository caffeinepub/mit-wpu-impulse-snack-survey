export function SurveyHeader() {
  return (
    <div className="bg-[oklch(0.28_0.12_255)] text-white">
      <div className="max-w-3xl mx-auto px-4 py-8 sm:py-10">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm">MIT</span>
          </div>
          <p className="text-white/80 text-sm font-medium tracking-wide uppercase">
            MIT World Peace University, Pune
          </p>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-normal leading-tight mb-3">
          Impulsive Snack &amp; Sweet Purchases on Quick-Commerce Food Delivery
          Apps
        </h1>
        <p className="text-white/75 text-sm leading-relaxed">
          Study among Urban College Students &amp; Young Professionals in
          Hostel/PG in Pune &nbsp;&bull;&nbsp; ~10 min &nbsp;&bull;&nbsp;
          Confidential &nbsp;&bull;&nbsp; 4 Sections &nbsp;&bull;&nbsp; All
          fields required unless marked optional
        </p>
      </div>
    </div>
  );
}
