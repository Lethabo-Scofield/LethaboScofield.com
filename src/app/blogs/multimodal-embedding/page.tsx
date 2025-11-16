"use client";

import React from "react";
import 'katex/dist/katex.min.css';
import { BlockMath } from 'react-katex';
import Image from 'next/image';
import Header from "@/components/sections/header";

const Phase1Blog: React.FC = () => {
    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans text-gray-900">
            <Header />

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">Multimodal Embedding Generator</h1>
            <p className="text-sm text-gray-500 mb-6">Date: Nov 15</p>

            <div className="text-center mb-6">
                <Image
                    src="/images/multimodal_header.png"
                    alt="Multimodal AI Illustration"
                    width={800}
                    height={400}
                    className="rounded-lg w-full h-auto object-cover"
                />
            </div>

            <section className="mb-6">
                <p className="text-base sm:text-lg leading-relaxed">
                    Phase 1 of my multimodal AI project explores <strong>connecting images and language</strong> in a unified mathematical space. This allows AI to relate visual and textual information systematically.
                </p>
            </section>

            <section className="mb-6">
                <h2 className="text-xl sm:text-2xl font-semibold mb-2">Dataset</h2>
                <p className="mb-2">I created a dataset consisting of image-text pairs:</p>
                <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto text-sm sm:text-base mb-2">
                    {`multi_modal_dataset/
├─ images/
│  ├─ image_001.png
│  ├─ image_002.png
│  └─ ...
└─ captions.json`}
                </pre>
                <p className="mb-2">Example entry (captions.json):</p>
                <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto text-sm sm:text-base">
                    {`{
  "image_001.png": "A bird perched on a branch",
  "image_002.png": "A futuristic city skyline at night"
}`}
                </pre>
            </section>

            <section className="mb-6">
                <h2 className="text-xl sm:text-2xl font-semibold mb-2">Embedding Generation</h2>
                <p className="mb-2">Using <strong>CLIP (ViT-B/32)</strong>, embeddings are generated for both images and text:</p>

                <p className="mb-1">Image embedding:</p>
                <BlockMath math={`\\mathbf{v}_i = \\frac{\\text{encode\\_image}(I_i)}{\\|\\text{encode\\_image}(I_i)\\|}`} />

                <p className="mb-1 mt-4">Text embedding:</p>
                <BlockMath math={`\\mathbf{t}_i = \\frac{\\text{encode\\_text}(T_i)}{\\|\\text{encode\\_text}(T_i)\\|}`} />

                <p className="mb-1 mt-4">Cosine similarity is used to relate image and text:</p>
                <BlockMath math={`\\text{sim}(\\mathbf{v}_i, \\mathbf{t}_j) = \\frac{\\mathbf{v}_i \\cdot \\mathbf{t}_j}{\\|\\mathbf{v}_i\\| \\, \\|\\mathbf{t}_j\\|}`} />
            </section>

            <section className="mb-6">
                <h2 className="text-xl sm:text-2xl font-semibold mb-2">Vector Storage</h2>
                <p className="mb-2">Embeddings are stored as vectors for fast retrieval and analysis:</p>
                <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto text-sm sm:text-base">
                    {`embeddings/
├─ embedding_001_image.pt
├─ embedding_001_text.pt
├─ embedding_002_image.pt
└─ embedding_002_text.pt`}
                </pre>
            </section>

            <section className="mb-6">
                <h2 className="text-xl sm:text-2xl font-semibold mb-2">References</h2>
                <ul className="list-disc ml-5 space-y-1 text-base sm:text-lg">
                    <li><a href="https://proceedings.mlr.press/v139/radford21a" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">CLIP Learning Transferable Visual Models From Natural Language Supervision</a></li>
                    <li><a href="https://arxiv.org/abs/2107.07651" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">ALBEF Align Before Fuse: Vision and Language Representation Learning</a></li>
                </ul>
            </section>

            <section className="mt-8 text-center">
                <a href="/blog" className="inline-block bg-gray-900 text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-800 transition">Explore Project</a>
            </section>
        </div>
    );
};

export default Phase1Blog;
