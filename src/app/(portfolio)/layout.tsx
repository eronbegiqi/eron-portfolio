import CustomCursor from "@/components/CustomCursor";
import EasterEggs from "@/components/EasterEggs";

/** Shell of the main portfolio. Role pages sit outside this group and keep the normal cursor. */
export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-custom-cursor className="contents">
      <CustomCursor />
      <EasterEggs />
      {children}
    </div>
  );
}
