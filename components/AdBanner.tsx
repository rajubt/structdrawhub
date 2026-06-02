// Placeholder for Google AdSense ad units
// Replace data-ad-* attributes with your actual AdSense publisher and slot IDs

type AdSize = "banner" | "rectangle" | "leaderboard" | "sidebar";

const sizeMap: Record<AdSize, { label: string; h: string }> = {
  banner: { label: "728×90 Leaderboard Ad", h: "h-24" },
  leaderboard: { label: "970×90 Billboard Ad", h: "h-24" },
  rectangle: { label: "300×250 Medium Rectangle Ad", h: "h-64" },
  sidebar: { label: "160×600 Wide Skyscraper Ad", h: "h-96" },
};

export default function AdBanner({ size = "banner" }: { size?: AdSize }) {
  const { label, h } = sizeMap[size];
  return (
    <div
      className={`w-full ${h} bg-gray-100 border border-dashed border-gray-300 flex items-center justify-center rounded-lg my-4`}
      aria-label="Advertisement"
    >
      {/*
        To activate AdSense, replace this div with:
        <ins
          className="adsbygoogle"
          style={{ display: "block" }}
          data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
          data-ad-slot="XXXXXXXXXX"
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      */}
      <span className="text-xs text-gray-400 font-medium">{label}</span>
    </div>
  );
}
