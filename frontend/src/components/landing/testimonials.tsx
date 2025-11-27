"use client";
import { motion } from "framer-motion";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Alex Rivera",
      role: "Podcast Creator • 150K Subscribers",
      avatar: "https://i.pravatar.cc/150?img=1",
      content:
        "Chopp has completely changed my content game! I can turn my 2-hour podcast episodes into viral TikTok clips in minutes. My engagement has increased by 300% since I started using it.",
      rating: 5,
    },
    {
      name: "Maya Patel",
      role: "YouTube Creator • 500K Subscribers",
      avatar: "https://i.pravatar.cc/150?img=3",
      content:
        "As a full-time creator, time is everything. Chopp's AI finds the perfect moments from my long-form content that I would have missed. It's like having a personal video editor.",
      rating: 5,
    },
    {
      name: "Jordan Kim",
      role: "Twitch Streamer • 75K Followers",
      avatar: "https://i.pravatar.cc/150?img=5",
      content:
        "I stream for 6+ hours daily and Chopp automatically creates highlight reels from my best moments. My YouTube shorts now get millions of views thanks to this tool.",
      rating: 5,
    },
    {
      name: "Sofia Martinez",
      role: "Business Podcast Host",
      avatar: "https://i.pravatar.cc/150?img=15",
      content:
        "My interview podcast gets way more reach now. Chopp picks out the most quotable moments and turns them into shareable clips. My LinkedIn engagement has skyrocketed!",
      rating: 5,
    },
    {
      name: "David Chen",
      role: "Educational Content Creator",
      avatar: "https://i.pravatar.cc/150?img=17",
      content:
        "I create 3-hour coding tutorials and Chopp helps me extract the key learning moments into bite-sized clips. My students love the quick reference videos it creates.",
      rating: 5,
    },
    {
      name: "Emma Thompson",
      role: "Lifestyle Vlogger • 200K Subscribers",
      avatar: "https://i.pravatar.cc/150?img=19",
      content:
        "Chopp understands my content style perfectly. It finds the funny, emotional, and engaging moments that my audience loves. My short-form content now performs 10x better.",
      rating: 5,
    },
    {
      name: "Marcus Johnson",
      role: "Sports Commentary Podcaster",
      avatar: "https://i.pravatar.cc/150?img=21",
      content:
        "Game analysis videos are long, but Chopp finds those 'wow' moments and controversial takes that get people talking. My clips regularly go viral on Twitter now.",
      rating: 5,
    },
    {
      name: "Zara Ahmed",
      role: "Tech Review Creator • 300K Subscribers",
      avatar: "https://i.pravatar.cc/150?img=23",
      content:
        "Product reviews can be lengthy, but Chopp extracts the key verdict moments and feature highlights. My audience gets the info they need in digestible clips.",
      rating: 5,
    },
    {
      name: "Ryan O'Connor",
      role: "Comedy Podcast Host",
      avatar: "https://i.pravatar.cc/150?img=25",
      content:
        "Chopp has an amazing ability to find the funniest moments from our 2-hour comedy shows. Our Instagram reels now get 100K+ views regularly. It's a game-changer!",
      rating: 5,
    },
    {
      name: "Priya Singh",
      role: "Wellness & Mindfulness Creator",
      avatar: "https://i.pravatar.cc/150?img=27",
      content:
        "My meditation and wellness content reaches so many more people now. Chopp creates inspiring quote clips and key teaching moments that resonate deeply with my community.",
      rating: 5,
    },
  ];

  const StarIcon = () => (
    <svg
      className="w-4 h-4 text-yellow-500"
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );

  return (
    <section id="testimonials" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-20 flex flex-col gap-3"
        >
          <h2 className="text-xl font-semibold sm:text-2xl bg-linear-to-b from-foreground to-muted-foreground text-transparent bg-clip-text">
            Loved by Creators Worldwide
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground text-center">
            Join thousands of content creators who are growing their audience with chopp.
          </p>
        </motion.div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.05,
                ease: "easeOut",
              }}
              className="break-inside-avoid mb-8"
            >
              <div className="p-6 rounded-xl bg-card border border-border transition-colors duration-300">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed text-sm">
                  &ldquo;{testimonial.content}&rdquo;
                </p>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-linear-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center text-sm font-medium border border-primary/20">
                    {testimonial.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">
                      {testimonial.name}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
