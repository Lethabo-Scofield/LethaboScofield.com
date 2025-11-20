"use client";

import React from "react";
import "katex/dist/katex.min.css";
import { BlockMath } from "react-katex";
import Image from "next/image";
import { FiGithub } from "react-icons/fi";
import Header from "@/components/sections/header";

const ObjectAnnotationBlog: React.FC = () => {
    return (
        <>
            <Header />
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans text-gray-900">

                <article className="space-y-12">

                    <header className="space-y-3">
                        <h1 className="text-3xl sm:text-4xl font-bold">
                            Deep Learning Driven Object Annotation With Human Verification
                        </h1>
                        <p className="text-sm text-gray-500">Nov 20, 2025</p>
                    </header>

                    <figure>
                        <Image
                            src="/images/data_pipeline.png"
                            alt="Data Annotation Pipeline"
                            width={800}
                            height={400}
                            className="rounded-lg w-full h-auto object-cover"
                        />
                    </figure>

                    <section className="space-y-4 text-lg leading-relaxed">
                        <p>
                            This project builds an end-to-end object annotation pipeline that integrates YOLOv8 inference with structured human verification. The system accelerates dataset creation by combining automated bounding box prediction with manual review steps that ensure annotation accuracy.
                        </p>
                        <p>
                            Raw images pass through a detection model, then each prediction is inspected by a human who approves or corrects the annotation. Verified samples are exported into standardized formats suitable for training deep learning models.
                        </p>
                    </section>

                    <section className="space-y-6">
                        <h2 className="text-2xl font-semibold">Problem Statement</h2>
                        <p className="text-lg leading-relaxed">
                            High performance detection models depend on precise labeled datasets. Manual annotation alone is slow and error prone, which restricts scalability. Inconsistent bounding boxes degrade training stability, introduce label noise, and reduce generalization.
                        </p>

                        <ul className="list-disc ml-6 space-y-2 text-lg">
                            <li>Annotation latency scales linearly with dataset size.</li>
                            <li>Human mistakes introduce noisy targets and reduce model performance.</li>
                            <li>Most workflows lack a combined detection and verification structure.</li>
                        </ul>
                    </section>

                    <section className="space-y-6">
                        <h2 className="text-2xl font-semibold">Deep Learning Inference Layer</h2>

                        <p className="text-lg leading-relaxed">
                            The system uses YOLOv8 Nano as the initial detector. Each image is transformed into a tensor and passed through the convolutional backbone and detection head.
                        </p>

                        <div className="border border-gray-300 rounded-lg p-4 bg-gray-50">
                            <BlockMath math={`y_i = f_{\\theta}(x_i)`} />
                        </div>

                        <p className="text-lg leading-relaxed mt-4">
                            YOLO predicts bounding box coordinates, objectness logits, and class distributions. The full objective combines localization, objectness, and classification components:
                        </p>

                        <div className="border border-gray-300 rounded-lg p-4 bg-gray-50">
                            <BlockMath math={`L = \\lambda_{coord}\\sum_i[(x_i - \\hat{x}_i)^2 + (y_i - \\hat{y}_i)^2 + (w_i - \\hat{w}_i)^2 + (h_i - \\hat{h}_i)^2] + \\sum_i BCE(o_i, \\hat{o}_i) + \\sum_i CE(c_i, \\hat{c}_i)`} />
                        </div>

                        <p className="text-lg leading-relaxed">
                            Predictions are filtered using Non Maximum Suppression to remove redundant overlapping detections.
                        </p>
                    </section>

                    <section className="space-y-6">
                        <h2 className="text-2xl font-semibold">Human in the Loop Verification</h2>

                        <p className="text-lg leading-relaxed">
                            After inference, each prediction is reviewed by a human operator. The interface displays the detected bounding boxes for approval or correction. This creates a hybrid labeling pipeline where the model proposes and the human confirms.
                        </p>

                        <div className="border border-gray-300 rounded-lg p-4 bg-gray-50">
                            <BlockMath math={`\\theta \\leftarrow \\theta - \\eta \\nabla_{\\theta} L_{human}`} />
                        </div>
                    </section>

                    <section className="space-y-6">
                        <h2 className="text-2xl font-semibold">Data Management and Export</h2>

                        <p className="text-lg leading-relaxed">
                            Verified annotations are exported in JSON, CSV, and PNG formats. The final dataset integrates seamlessly with training pipelines for robotics, industrial inspection, and research.
                        </p>

                        <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                            {`annotations/
├─ image_001.json
├─ image_001_overlay.png
├─ labels.csv
└─ metadata.json`}
                        </pre>
                    </section>

                    <section className="space-y-6">
                        <h2 className="text-2xl font-semibold">Applications</h2>

                        <ul className="list-disc ml-6 space-y-2 text-lg">
                            <li>Dataset creation for deep learning research.</li>
                            <li>Robotics and real-time embedded vision systems.</li>
                            <li>High precision annotation for industrial automation.</li>
                            <li>Bootstrapping new detection models at low labeling cost.</li>
                        </ul>
                    </section>

                    <section className="space-y-6">
                        <h2 className="text-2xl font-semibold">References</h2>

                        <ul className="list-disc ml-6 space-y-2 text-lg">

                            <li>
                                <a
                                    href="https://arxiv.org/abs/2004.10934"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-700 hover:underline"
                                >
                                    Bochkovskiy et al. YOLOv4: Optimal Speed and Accuracy of Object Detection.
                                </a>
                            </li>

                            <li>
                                <a
                                    href="https://docs.ultralytics.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-700 hover:underline"
                                >
                                    Jocher et al. Ultralytics YOLOv8 Documentation.
                                </a>
                            </li>

                            <li>
                                <a
                                    href="https://arxiv.org/abs/1506.02640"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-700 hover:underline"
                                >
                                    Redmon et al. You Only Look Once: Unified Real-Time Object Detection.
                                </a>
                            </li>

                            <li>
                                <a
                                    href="https://www.deeplearningbook.org/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-700 hover:underline"
                                >
                                    Goodfellow et al. Deep Learning. MIT Press.
                                </a>
                            </li>

                            <li>
                                <a
                                    href="https://arxiv.org/abs/1311.2524"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-700 hover:underline"
                                >
                                    Girshick et al. Rich Feature Hierarchies for Accurate Object Detection.
                                </a>
                            </li>

                        </ul>
                    </section>

                    <footer className="pt-6 border-t">
                        <p className="text-lg mb-4">
                            The full implementation including inference, annotation UI, and data export is available below.
                        </p>

                        <a
                            href="https://github.com/YourUsername/YourRepo"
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

export default ObjectAnnotationBlog;
