"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "~/components/ui/accordion";
import { motion } from "framer-motion";

export default function Faq() {
  const accordionItems = [
    {
      title: "How does chopp work?",
      content: (
        <div className="text-muted-foreground leading-relaxed">
          chopp leverages big data to analyze your video content in relation to the latest social and marketing 
          trends from major platforms, and generates a comprehensive understanding of your video for a data-driven 
          decision on content repurposing. It then uses the highlighting moments of your long video, reframes them 
          into a viral-worthy short and polishes it with dynamic captions, AI-tailored, smooth transitions to ensure the 
          clip is content and attention-grabbing, and ends with a strong call-to-action.{" "}
          <a
            href="/how-it-works"
            className="text-primary underline hover:text-primary/80 transition-colors"
          >
            Learn more
          </a>
        </div>
      ),
    },
    {
      title: "What types of videos can I upload?",
      content: (
        <div className="text-muted-foreground leading-relaxed">
          chopp supports most video formats including MP4, MOV, AVI, and WebM. You can upload podcasts, 
          interviews, tutorials, webinars, live streams, and any long-form content. The platform works best 
          with videos that have clear audio and are at least 5 minutes long to extract meaningful clips.
        </div>
      ),
    },
    {
      title: "Which languages are supported?",
      content: (
        <div className="text-muted-foreground leading-relaxed">
          chopp currently supports English content with plans to expand to Spanish, French, German, 
          Portuguese, and other major languages. Our AI is trained to understand context, emotions, 
          and viral moments regardless of accent or speaking style.
        </div>
      ),
    },
    {
      title: "Can I add captions?",
      content: (
        <div className="text-muted-foreground leading-relaxed">
          Yes! chopp automatically generates dynamic, engaging captions for your clips. You can customize 
          the caption style, font, colors, and positioning to match your brand. The AI ensures captions 
          are perfectly timed and highlight key moments for maximum engagement.
        </div>
      ),
    },
    {
      title: "Is chopp free to use?",
      content: (
        <div className="text-muted-foreground leading-relaxed">
          chopp offers a free tier with limited credits to get you started. For creators who need more 
          clips and advanced features, we offer affordable subscription plans. Check out our{" "}
          <a
            href="#pricing"
            className="text-primary underline hover:text-primary/80 transition-colors"
          >
            pricing page
          </a>
          {" "}for detailed information.
        </div>
      ),
    },
  ];

  return (
    <motion.section
      initial={{ y: 20, opacity: 0 }}
      whileInView={{
        y: 0,
        opacity: 1,
      }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.2, type: "spring", bounce: 0 }}
      className="relative w-full mx-auto px-4 py-16 sm:py-24 flex flex-col justify-center items-center"
      id="faq"
    >
      <div className="flex flex-col gap-4 justify-center items-center mb-12">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center text-foreground">
          Got questions?
        </h2>
      </div>
      
      <div className="w-full max-w-6xl">
        <Accordion type="single" collapsible className="w-full space-y-4">
          {accordionItems.map((item, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card/50 backdrop-blur-sm border border-border/20 rounded-xl px-6 py-2 hover:bg-card/70 transition-all duration-200"
            >
              <AccordionTrigger className="text-left text-base sm:text-lg font-medium text-foreground hover:no-underline py-6">
                {item.title}
              </AccordionTrigger>
              <AccordionContent className="pb-6 pt-0">
                {item.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </motion.section>
  );
}
