"use client";

import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { ArticlesSection } from "@/components/articles-section";
import { ExperienceSection } from "@/components/career-section";
import { FloatingChatButton } from "@/components/floating-chat-button";
import { ChatSidebar } from "@/components/chat-sidebar";

export default function Portfolio() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="max-w-5xl mx-auto px-6 pt-20">
        <HeroSection />
        <ArticlesSection />
        <ExperienceSection />
        <footer className="py-12 border-t border-border mt-12">
          <p className="text-sm text-muted-foreground text-center">
            Built with Next.js and Tailwind CSS
          </p>
        </footer>
      </main>
      <FloatingChatButton onClick={() => setIsChatOpen(true)} />
      <ChatSidebar isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}
