"use client";

import Header from "@/components/sections/header";
import Link from "next/link";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
          About
        </h1>

        <section className="space-y-6 text-lg leading-relaxed">
          <p>
            I am Lethabo (Scofield), an AI/ML Engineer specializing in neural networks and machine learning systems. My work focuses on understanding how models perceive and represent information, reason across inputs, and adapt to complex environments, including reinforcement learning (RL) techniques such as those described in <Link href="https://arxiv.org/abs/1812.05551" target="_blank" className="text-blue-700 hover:underline">Proximal Policy Optimization (PPO)</Link>.
          </p>

          <p>
            My experiments are guided by state-of-the-art research. For example, in representation learning, I reference <Link href="https://arxiv.org/abs/2006.03652" target="_blank" className="text-blue-700 hover:underline">Transformers for attention-based models</Link>. In vision-language alignment, I study <Link href="https://arxiv.org/abs/2107.07651" target="_blank" className="text-blue-700 hover:underline">ALBEF: Align Before Fuse</Link> and <Link href="https://proceedings.mlr.press/v139/radford21a" target="_blank" className="text-blue-700 hover:underline">CLIP: Contrastive Language-Image Pre-training</Link>. Each experiment integrates these insights to test model reasoning and semantic understanding across modalities.
          </p>

          <p>
            I run Olyxee, a project dedicated to deploying neural networks on heterogeneous edge devices. The approach takes inspiration from research on model quantization and optimization for limited-resource environments, such as <Link href="https://arxiv.org/abs/1510.00149" target="_blank" className="text-blue-700 hover:underline">Deep Compression</Link>.
          </p>

          <p>
            This site documents experiments, research notes, and small projects. Each post links directly to the research foundations behind the work, showing how theoretical insights are applied in practical neural network design and multimodal reasoning.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold mb-4">Focus Areas</h2>
          <ul className="space-y-3 text-lg">
            <li>Representation learning and embedding systems (<Link href="https://arxiv.org/abs/2006.03652" target="_blank" className="text-blue-700 hover:underline">Transformers</Link>)</li>
            <li>Vision and language alignment (<Link href="https://proceedings.mlr.press/v139/radford21a" target="_blank" className="text-blue-700 hover:underline">CLIP</Link>, <Link href="https://arxiv.org/abs/2107.07651" target="_blank" className="text-blue-700 hover:underline">ALBEF</Link>)</li>
            <li>Neural network architecture experiments (<Link href="https://arxiv.org/abs/2006.03652" target="_blank" className="text-blue-700 hover:underline">Attention & Transformers</Link>)</li>
            <li>Verification frameworks for model deployment (<Link href="https://arxiv.org/abs/1510.00149" target="_blank" className="text-blue-700 hover:underline">Deep Compression</Link>)</li>
            <li>Edge and on-device inference optimizations (<Link href="https://arxiv.org/abs/1510.00149" target="_blank" className="text-blue-700 hover:underline">Quantization & Pruning</Link>)</li>
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold mb-4">Current Work</h2>
          <p className="text-lg leading-relaxed">
            My ongoing experiments focus on multimodal representation learning. The goal is to connect images and language in a shared mathematical space. I generate embeddings for both modalities using approaches inspired by <Link href="https://proceedings.mlr.press/v139/radford21a" target="_blank" className="text-blue-700 hover:underline">CLIP</Link> and <Link href="https://arxiv.org/abs/2107.07651" target="_blank" className="text-blue-700 hover:underline">ALBEF</Link>. These embeddings are stored in vectors for fast retrieval and analysis, allowing me to test semantic alignment and reasoning across modalities.
          </p>
        </section>

        <section className="mt-12 mb-16">
          <h2 className="text-2xl font-semibold mb-4">Contact</h2>
          <p className="text-lg leading-relaxed">
            For collaboration, research discussions, or project inquiries, reach out through the Connect section on the homepage. I respond to questions related to experiments, neural system design, and deployment frameworks.
          </p>
        </section>
      </main>
    </div>
  );
};

export default AboutPage;
