import type { Achievement } from "@/types";

/** Cards for the "Beyond the Code" section on the home page — bootcamps, team moments and ways to connect. */
export const beyondTheCode: Achievement[] = [
  {
    id: "flutter-bootcamp",
    title: "Flutter Bootcamp at DMX RGIT",
    icon: "🚀",
    image: "/assets/images/fame/flutterBootcamp.webp",
    description: "Led a hands-on Flutter & Dart bootcamp — from building cross-platform apps to GetX state management, MVC/MVVM architecture, and Firebase.",
    category: "Bootcamp",
    year: "2025",
  },
  {
    id: "connect-with-me",
    title: "Let's Build Something Innovative",
    icon: "🤝",
    image: "/assets/images/fame/letsBuildInnovative.webp",
    description: "Got an idea worth building? Connect with me and let's turn it into a real, shipped product together.",
    category: "Let's Connect",
    year: "2026",
  },
];
