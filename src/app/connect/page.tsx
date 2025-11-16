"use client";

import Header from "@/components/sections/header";
import { Mail, Github, Linkedin } from "lucide-react";
import Link from "next/link";

const ConnectPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
          Connect
        </h1>

        <p className="text-lg leading-relaxed mb-10">
          If you would like to discuss research, collaborate on a project, or explore work related to machine learning, neural networks, or deployment systems, you can reach me through the following platforms.
        </p>

        <div className="space-y-6">

          <Link
            href="mailto:scofieldlethabo@gmail.com"
            className="flex items-center space-x-4 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition"
          >
            <Mail className="h-6 w-6 text-foreground" />
            <span className="text-lg font-medium">scofieldlethabo@gmail.com</span>
          </Link>

          <Link
            href="https://github.com/Mr-ScoField-hub"
            target="_blank"
            className="flex items-center space-x-4 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition"
          >
            <Github className="h-6 w-6 text-foreground" />
            <span className="text-lg font-medium">GitHub Profile</span>
          </Link>

          <Link
            href="https://www.linkedin.com/in/lethabo-innocent-scofield-17b37a257/"
            target="_blank"
            className="flex items-center space-x-4 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition"
          >
            <Linkedin className="h-6 w-6 text-foreground" />
            <span className="text-lg font-medium">LinkedIn</span>
          </Link>

        </div>

        <p className="text-base text-gray-600 mt-12">
          I respond to most messages, especially those related to technical work, research alignment, or experiments featured on this site.
        </p>
      </main>
    </div>
  );
};

export default ConnectPage;
