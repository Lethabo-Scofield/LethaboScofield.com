"use client";

import React from "react";
import 'katex/dist/katex.min.css';
import { BlockMath } from 'react-katex';
import Image from 'next/image';
import Header from "@/components/sections/header";

const Phase1Blog: React.FC = () => {
    return (

        <div className="blog-container" style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem', fontFamily: 'system-ui, sans-serif', lineHeight: 1.6, color: '#111' }}>
            <Header />
            {/* Title */}
            <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>
                Phase 1 ~ Multimodal Embedding Generator
            </h1>
            <p style={{ fontSize: '0.95rem', color: '#555', marginBottom: '2rem' }}>Date: Nov 15</p>
            {/* Header Image */}
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <Image
                    src="/images/multimodal_header.png"
                    alt="Multimodal AI Illustration"
                    width={800}
                    height={400}
                    style={{ borderRadius: '12px' }}
                />
            </div>



            {/* Introduction */}
            <section style={{ marginBottom: '2rem' }}>
                <p>
                    Phase 1 of my multimodal AI project explores <strong>connecting images and language</strong> in a unified mathematical space.
                    This allows AI to relate visual and textual information systematically.
                </p>
            </section>

            {/* Dataset */}
            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem' }}>Dataset</h2>
                <p>I created a dataset consisting of image-text pairs:</p>
                <pre style={{ backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px', overflowX: 'auto' }}>
                    {`multi_modal_dataset/
├─ images/
│  ├─ image_001.png
│  ├─ image_002.png
│  └─ ...
└─ captions.json`}
                </pre>
                <p>Example entry (captions.json):</p>
                <pre style={{ backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px', overflowX: 'auto' }}>
                    {`{
  "image_001.png": "A bird perched on a branch",
  "image_002.png": "A futuristic city skyline at night"
}`}
                </pre>
            </section>

            {/* Embedding Generation */}
            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem' }}>Embedding Generation</h2>
                <p>Using <strong>CLIP (ViT-B/32)</strong>, embeddings are generated for both images and text:</p>

                <p>Image embedding:</p>
                <BlockMath math={`\\mathbf{v}_i = \\frac{\\text{encode\\_image}(I_i)}{\\|\\text{encode\\_image}(I_i)\\|}`} />

                <p>Text embedding:</p>
                <BlockMath math={`\\mathbf{t}_i = \\frac{\\text{encode\\_text}(T_i)}{\\|\\text{encode\\_text}(T_i)\\|}`} />

                <p>Cosine similarity is used to relate image and text:</p>
                <BlockMath math={`\\text{sim}(\\mathbf{v}_i, \\mathbf{t}_j) = \\frac{\\mathbf{v}_i \\cdot \\mathbf{t}_j}{\\|\\mathbf{v}_i\\| \\, \\|\\mathbf{t}_j\\|}`} />
            </section>

            {/* Vector Storage */}
            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem' }}>Vector Storage</h2>
                <p>Embeddings are stored as vectors for fast retrieval and analysis:</p>
                <pre style={{ backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px', overflowX: 'auto' }}>
                    {`embeddings/
├─ embedding_001_image.pt
├─ embedding_001_text.pt
├─ embedding_002_image.pt
└─ embedding_002_text.pt`}
                </pre>
            </section>

            {/* Deliverables */}
            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem' }}>Deliverables Phase 1</h2>
                <ul style={{ listStyle: 'disc', marginLeft: '1.5rem' }}>
                    <li>Dataset of image-text pairs</li>
                    <li>Code to pair images with captions</li>
                    <li>Embedding generation using CLIP (ViT-B/32)</li>
                    <li>Vector storage design for fast retrieval and analysis</li>
                </ul>
            </section>

            {/* References */}
            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem' }}>References</h2>
                <ul style={{ listStyle: 'disc', marginLeft: '1.5rem' }}>
                    <li><a href="https://proceedings.mlr.press/v139/radford21a" target="_blank" rel="noopener noreferrer" style={{ color: '#1a0dab' }}>CLIP  Learning Transferable Visual Models From Natural Language Supervision</a></li>
                    <li><a href="https://arxiv.org/abs/2107.07651" target="_blank" rel="noopener noreferrer" style={{ color: '#1a0dab' }}>ALBEF  Align Before Fuse: Vision and Language Representation Learning</a></li>
                </ul>
            </section>

            {/* Blog Link */}
            <section style={{ marginTop: '2rem', textAlign: 'center' }}>
                <a href="/blog" style={{ color: '#ffffff', backgroundColor: '#111', padding: '0.75rem 1.5rem', borderRadius: '20px', textDecoration: 'none', fontWeight: 600 }}>Explore Project</a>
            </section>

        </div>
    );
};

export default Phase1Blog;
