import { ChatPanel } from "@/components/chat-panel";
import { BarChart3, TrendingUp, Shield } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-background via-background to-muted/20 font-sans">
      {/* Main Dashboard Container */}
      <div className="h-screen flex-1 flex flex-col">
        {/* Premium Header */}
        <header className="relative z-10 border-b border-border/50 bg-gradient-to-r from-background/95 via-background/98 to-background/95 backdrop-blur-xl shadow-sm">
          <div className="px-8 py-2 flex items-center justify-between">
            {/* Logo and Title Section */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/30 rounded-xl blur-lg" />
                <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-primary via-primary to-primary/80 shadow-lg">
                  <Shield className="w-6 h-6 text-primary-foreground" />
                </div>
              </div>
              <div>
                <h1 className="text-xl font-bold text-primary bg-gradient-to-r from-foreground via-foreground to-foreground/80 bg-clip-text flex items-center gap-2">
                  Smart Decision Board
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold border border-primary/20">
                    <TrendingUp className="w-3 h-3" />
                    Live
                  </span>
                </h1>
                <p className="text-sm text-primary font-medium mt-0.5">
                  Fraud Analytics Copilot • Real-time Insights
                </p>
              </div>
            </div>

          </div>
        </header>

        {/* Power BI Dashboard Container with Premium Frame */}
        <div className="flex-1 relative px-4 py-2 overflow-hidden">
          <div className="relative h-full rounded-2xl overflow-hidden shadow-2xl border border-border/50 bg-card/30 backdrop-blur-sm">
            {/* Subtle gradient overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none z-10" />

            {/* Dashboard iframe */}
            <iframe
              src="https://app.powerbi.com/view?r=eyJrIjoiZTFkNGQwOTItZjFlMS00NjZhLWExMDgtNTU1NjhiYmRmYjY2IiwidCI6ImYyNzY4MjlhLTljZjAtNDE2YS1iYmJmLTJjYjNhOWZhYTc1OSJ9&filterPaneEnabled=false&navContentPaneEnabled=false%22"
              className="w-full h-full border-0 relative z-0"
              title="Power BI Analytics Dashboard"
            />

            {/* Corner Decorations */}
            <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none z-10" />
            <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-accent/10 to-transparent pointer-events-none z-10" />
          </div>
        </div>
      </div>

      {/* Premium Chat Panel */}
      <ChatPanel />
    </div>
  );
}
