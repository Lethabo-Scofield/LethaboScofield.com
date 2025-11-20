"use client";

import React from "react";
import 'katex/dist/katex.min.css';
import { BlockMath } from 'react-katex';
import Image from 'next/image';
import { FiGithub } from "react-icons/fi";
import Header from "@/components/sections/header";

const MultimodalBlog: React.FC = () => {
    return (
        <>
            <Header />
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans text-gray-900">


                <article className="space-y-12">

                    <header className="space-y-3">
                        <h1 className="text-3xl sm:text-4xl font-bold">
                            Multimodal Embedding Generator
                        </h1>
                        <p className="text-sm text-gray-500">Nov 16, 2025</p>
                    </header>

                    <figure>
                        <Image
                            src="/images/multimodal_header.png"
                            alt="Multimodal AI Illustration"
                            width={800}
                            height={400}
                            className="rounded-lg w-full h-auto object-cover"
                        />
                    </figure>

                    <section className="space-y-4">
                        <p className="text-lg leading-relaxed">
                            This project investigates how a neural network can connect images and language by converting them into a shared representation. The goal is to build a system that understands how visual and textual descriptions relate at a structural level. This is the core of many modern AI systems, from semantic search to visual question answering.
                        </p>
                    </section>

                    <section className="space-y-6">
                        <h2 className="text-2xl font-semibold">Dataset</h2>
                        <p className="text-lg leading-relaxed">
                            The dataset consists of paired images and captions. Each caption describes the content of a specific image. This pairing allows the model to learn how visual features align with language.
                        </p>

                        <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                            {`multi_modal_dataset/
├─ images/
│  ├─ image_001.png
│  ├─ image_002.png
│  └─ ...
└─ captions.json`}
                        </pre>

                        <p className="text-lg">Example captions file entry:</p>

                        <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                            {`{
  "image_001.png": "A bird perched on a branch",
  "image_002.png": "A futuristic city skyline at night"
}`}
                        </pre>
                    </section>

                    <section className="space-y-6">
                        <h2 className="text-2xl font-semibold">Embedding Generation</h2>

                        <p className="text-lg leading-relaxed">
                            The system uses CLIP with the ViT-B32 backbone to generate embeddings. Each image and caption is converted into a vector that captures its meaning. These vectors are then normalized to ensure consistent comparison.
                        </p>

                        <p className="text-lg">Image embedding:</p>
                        <BlockMath math={`\\mathbf{v}_i = \\frac{f_{\\text{img}}(I_i)}{\\lVert f_{\\text{img}}(I_i) \\rVert}`} />

                        <p className="text-lg mt-4">Text embedding:</p>
                        <BlockMath math={`\\mathbf{t}_i = \\frac{f_{\\text{text}}(T_i)}{\\lVert f_{\\text{text}}(T_i) \\rVert}`} />

                        <p className="text-lg mt-4">Similarity between embeddings is computed using cosine similarity:</p>
                        <BlockMath math={`\\text{sim}(\\mathbf{v}_i, \\mathbf{t}_j) = \\frac{\\mathbf{v}_i \\cdot \\mathbf{t}_j}{\\lVert \\mathbf{v}_i \\rVert \\lVert \\mathbf{t}_j \\rVert}`} />

                    </section>

                    <section className="space-y-6">
                        <h2 className="text-2xl font-semibold">Vector Storage</h2>
                        <figure>
                            <Image
                                src="/images/vector.jpg"
                                alt="vector AI Illustration"
                                width={800}
                                height={400}
                                className="rounded-lg w-full h-auto object-cover"
                            />
                        </figure>
                        <p className="text-lg leading-relaxed">
                            Once generated, each embedding is saved for retrieval. This makes it possible to compare new images or text directly against the stored vectors without recomputing the entire dataset.
                        </p>

                        <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                            {`embeddings/
├─ embedding_001_image.pt
├─ embedding_001_text.pt
├─ embedding_002_image.pt
└─ embedding_002_text.pt`}
                        </pre>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">Applications</h2>
                        <p className="text-lg leading-relaxed">
                            Mapping images and text into a unified vector space creates several practical capabilities.
                        </p>
                        <ul className="list-disc ml-6 space-y-2 text-lg">
                            <li>Searching for images using natural language descriptions.</li>
                            <li>Measuring similarity between visual and textual concepts.</li>
                            <li>Building recommendation models that combine both image and text features.</li>
                            <li>Providing foundations for multimodal AI research and experimentation.</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">References</h2>
                        <ul className="list-disc ml-6 space-y-2 text-lg">
                            <li>
                                <a href="https://proceedings.mlr.press/v139/radford21a"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-700 hover:underline">
                                    CLIP Learning Transferable Visual Models From Natural Language Supervision
                                </a>
                            </li>
                            <li>
                                <a href="https://arxiv.org/abs/2107.07651"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-700 hover:underline">
                                    ALBEF Align Before Fuse Vision and Language Representation Learning
                                </a>
                            </li>
                        </ul>
                    </section>

                    <footer className="pt-6 border-t">
                        <p className="text-lg mb-4">
                            The full implementation including preprocessing, embedding generation and visualization is available here.
                        </p>
                        <a
                            href="https://github.com/Mr-ScoField-hub/multimodal-embeddings.git"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-gray-900 hover:text-gray-700 transition text-lg font-semibold"
                        >
                            <FiGithub size={24} />
                            View the Project on GitHub
                        </a>
                    </footer>

                </article>
            </div>
        </>
    );
};

export default MultimodalBlog;
