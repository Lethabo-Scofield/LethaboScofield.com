import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, BriefcaseBusiness, Building2, Flag, GraduationCap, Microscope, Pointer } from "lucide-react";
import BiographyContents from "./biography-contents";
import "./biography.css";

const title = "Lethabo Scofield — Biography, Career, Education & Research";
const description = "Explore the biography, education, professional career, entrepreneurship and artificial intelligence research of Lethabo Scofield, founder of Olyxee.";
const url = "https://lethaboscofield.web.app/about";
const portrait = {
  url: "https://lethaboscofield.web.app/about-assets/portrait.webp",
  width: 1254,
  height: 1254,
  alt: "Portrait of Lethabo Scofield",
};

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: { type: "profile", title, description, url, siteName: "Lethabo Scofield", images: [portrait] },
  twitter: { card: "summary", title, description, images: [portrait] },
};

export const viewport: Viewport = { themeColor: "#fdfcf9" };

const profileSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": "https://lethaboscofield.web.app/about#profilepage",
      "url": "https://lethaboscofield.web.app/about",
      "name": "Lethabo Scofield — Biography, Career, Education & Research",
      "description": "Explore the biography, education, professional career, entrepreneurship and artificial intelligence research of Lethabo Scofield, founder of Olyxee.",
      "dateModified": "2026-12-29",
      "mainEntity": {
        "@id": "https://lethaboscofield.web.app/about#person"
      }
    },
    {
      "@type": "Person",
      "@id": "https://lethaboscofield.web.app/about#person",
      "name": "Lethabo Scofield",
      "alternateName": "Lethabo Innocent Makonto",
      "url": "https://lethaboscofield.web.app/about",
      "image": "https://lethaboscofield.web.app/about-assets/portrait.webp",
      "description": "South African technology entrepreneur, AI engineer and researcher; founder and CEO of Olyxee and Blackroid.",
      "jobTitle": [
        "Founder and Chief Executive Officer",
        "Artificial Intelligence Engineer",
        "Researcher"
      ],
      "nationality": {
        "@type": "Country",
        "name": "South Africa"
      },
      "worksFor": [
        {
          "@id": "https://lethaboscofield.web.app/about#olyxee"
        },
        {
          "@id": "https://lethaboscofield.web.app/about#blackroid"
        }
      ],
      "alumniOf": {
        "@type": "CollegeOrUniversity",
        "name": "University of Johannesburg",
        "url": "https://www.uj.ac.za/"
      },
      "knowsAbout": [
        "Artificial intelligence",
        "Machine learning",
        "Intelligent computing",
        "Representation learning",
        "Neuro-symbolic systems",
        "Reinforcement learning",
        "Software engineering",
        "Financial computing"
      ],
      "sameAs": [
        "https://www.linkedin.com/in/lethabo-scofield-17b37a257/",
        "https://github.com/Lethabo-Scofield",
        "https://pypi.org/user/Lethabo-Scofield/"
      ]
    },
    {
      "@type": "Organization",
      "@id": "https://lethaboscofield.web.app/about#olyxee",
      "name": "Olyxee",
      "url": "https://www.olyxee.com/",
      "founder": {
        "@id": "https://lethaboscofield.web.app/about#person"
      },
      "award": "Best AI Research and Innovation (South African AI Awards, 2026; one of the category winners)"
    },
    {
      "@type": "Organization",
      "@id": "https://lethaboscofield.web.app/about#blackroid",
      "name": "Blackroid",
      "url": "https://www.blackroid.com/",
      "founder": {
        "@id": "https://lethaboscofield.web.app/about#person"
      }
    }
  ]
};

export default function AboutPage() {
  return (
    <div className="biography-page" lang="en-ZA">
      <script type="application/ld+json">{JSON.stringify(profileSchema)}</script>
      <a className="skip" href="#biography">Skip to biography</a>
      <header className="site-head">

        <div className="wrap">
          <Link className="wordmark" href="/">Lethabo (Scofield)</Link>
          <nav className="site-nav" aria-label="Main navigation">
            <Link href="/">Blog</Link><Link href="/about" aria-current="page"><Pointer className="active-tab-icon" aria-hidden="true" />About</Link><Link href="/connect">Connect</Link>
          </nav>

        </div>

      </header>

      <main className="wrap" id="biography">

        <article aria-labelledby="person-name">

          <header className="profile">

            <div>
              <h1 id="person-name">Lethabo Scofield</h1>
              <p className="legal-name">Lethabo Innocent Makonto</p>
              <p className="designation">Technology entrepreneur, AI engineer and researcher</p>
              <p className="intro-text">Founder and chief executive officer of Olyxee and Blackroid, with work spanning intelligent computing, machine learning, software engineering and technical product development.<sup className="ref"><a href="#ref-1" aria-label="Reference 1">[1]</a></sup><sup className="ref"><a href="#ref-2" aria-label="Reference 2">[2]</a></sup><sup className="ref"><a href="#ref-3" aria-label="Reference 3">[3]</a></sup></p>
              <ul className="profile-links" aria-label="Professional profiles">
                <li><a href="https://www.linkedin.com/in/lethabo-scofield-17b37a257/">LinkedIn</a></li>
                <li><a href="https://github.com/Lethabo-Scofield">GitHub</a></li>
                <li><a href="https://pypi.org/user/Lethabo-Scofield/">PyPI</a></li>
              </ul>

            </div>

            <figure>
              <Image src="/about-assets/portrait.webp" width="1254" height="1254" priority alt="Portrait of Lethabo Scofield, founder and CEO of Olyxee" />
              <figcaption>Portrait supplied by <a href="https://www.blackroid.com/">Blackroid</a>.</figcaption>
            </figure>

          </header>

          <div className="layout">

            <aside className="sidebar" aria-label="Biography information and navigation">

              <div className="facts">
                <h2>Personal information</h2>
                <dl>

                  <div>
                    <dt><Flag className="fact-icon" aria-hidden="true" />Nationality</dt>
                    <dd>South African</dd>
                  </div>

                  <div>
                    <dt><BriefcaseBusiness className="fact-icon" aria-hidden="true" />Occupation</dt>
                    <dd>Entrepreneur, AI engineer, researcher</dd>
                  </div>

                  <div>
                    <dt><GraduationCap className="fact-icon" aria-hidden="true" />Education</dt>
                    <dd>University of Johannesburg</dd>
                  </div>

                  <div>
                    <dt><Building2 className="fact-icon" aria-hidden="true" />Organisations</dt>
                    <dd><a href="https://www.olyxee.com/">Olyxee</a> · <a href="https://www.blackroid.com/">Blackroid</a></dd>
                  </div>

                  <div>
                    <dt><Microscope className="fact-icon" aria-hidden="true" />Research interests</dt>
                    <dd>Intelligent computing, machine learning, autonomous systems</dd>
                  </div>

                  <div>
                    <dt><Award className="fact-icon" aria-hidden="true" />Notable recognition</dt>
                    <dd>Olyxee, Best AI Research and Innovation (2026)</dd>
                  </div>

                </dl>

              </div>
              <BiographyContents />
            </aside>

            <div className="body-copy">

              <section id="introduction" aria-labelledby="introduction-heading">
                <h2 id="introduction-heading">Introduction</h2>
                <p>Lethabo Innocent Makonto, professionally known as Lethabo Scofield, is a South African technology entrepreneur, artificial intelligence engineer and researcher based in Johannesburg. He is the founder and chief executive officer of <a href="https://www.olyxee.com/">Olyxee</a> and <a href="https://www.blackroid.com/">Blackroid</a>.<sup className="ref"><a href="#ref-1" aria-label="Reference 1">[1]</a></sup><sup className="ref"><a href="#ref-2" aria-label="Reference 2">[2]</a></sup><sup className="ref"><a href="#ref-3" aria-label="Reference 3">[3]</a></sup><sup className="ref"><a href="#ref-26" aria-label="Reference 26">[26]</a></sup></p>
                <p>His work combines machine learning, software engineering, technical product development and research into computational systems that can learn, reason and adapt. His publications and public projects cover financial computing, multimodal representation learning and applied machine learning.<sup className="ref"><a href="#ref-9" aria-label="Reference 9">[9]</a></sup><sup className="ref"><a href="#ref-16" aria-label="Reference 16">[16]</a></sup><sup className="ref"><a href="#ref-18" aria-label="Reference 18">[18]</a></sup></p>
              </section>

              <section id="education" aria-labelledby="education-heading">
                <h2 id="education-heading">Early life and education</h2>
                <p>Scofield completed his secondary education at Mmakaunyane Secondary School in 2023, according to his own account. He subsequently studied Business Information Technology at the University of Johannesburg, with his public professional profile recording attendance from 2024 to 2026. The exact formal qualification title has not been established from the publicly accessible record.<sup className="ref"><a href="#ref-3" aria-label="Reference 3">[3]</a></sup><sup className="ref"><a href="#ref-4" aria-label="Reference 4">[4]</a></sup><sup className="ref"><a href="#ref-26" aria-label="Reference 26">[26]</a></sup></p>
                <p>His professional education developed across software design, machine learning, product management and artificial intelligence. His LinkedIn profile lists the following training credentials, arranged by year of issue.<sup className="ref"><a href="#ref-3" aria-label="Reference 3">[3]</a></sup></p>
                <ul className="certs">
                  <li><span className="year">2023</span><span><span className="credential">Design Thinking for Innovation</span><span className="institution">University of Virginia</span></span></li>
                  <li><span className="year">2024</span><span><span className="credential">Principles of UX/UI Design</span><span className="institution">Meta</span></span></li>
                  <li><span className="year">2024</span><span><span className="credential">Software Engineering Specialization</span><span className="institution">Hong Kong University of Science and Technology</span></span></li>
                  <li><span className="year">2024</span><span><span className="credential">Artificial intelligence in 4IR</span><span className="institution">University of Johannesburg</span></span></li>
                  <li><span className="year">2024</span><span><span className="credential">Software Engineering</span><span className="institution">Hong Kong University of Science and Technology</span></span></li>
                  <li><span className="year">2025</span><span><span className="credential">Machine Learning for Product Managers</span><span className="institution">Duke University</span></span></li>
                  <li><span className="year">2025</span><span><span className="credential">Software Engineer</span><span className="institution">First National Bank</span></span></li>
                  <li><span className="year">2025</span><span><span className="credential">Prompt Engineering</span><span className="institution">Vanderbilt University</span></span></li>
                  <li><span className="year">2025</span><span><span className="credential">Modeling Software Systems</span><span className="institution">Hong Kong University of Science and Technology</span></span></li>
                  <li><span className="year">2025</span><span><span className="credential">AI and Machine Learning</span><span className="institution">Microsoft</span></span></li>
                </ul>
                <p className="note">The credentials are recorded as professional training and certifications; they are not represented as academic degrees from the issuing institutions.</p>
              </section>

              <section id="career" aria-labelledby="career-heading">
                <h2 id="career-heading">Professional career</h2>
                <p>According to his supplied career history, Scofield's early professional experience included machine learning work at Prodigy InfoTech, followed by engineering work at Inzalo EMS, where he progressed from junior to intermediate responsibilities. He later worked in AI research and engineering at Param Solutions. Public professional-directory records also associate him with those organisations, although their employment dates differ from his supplied chronology.<sup className="ref"><a href="#ref-4" aria-label="Reference 4">[4]</a></sup><sup className="ref"><a href="#ref-26" aria-label="Reference 26">[26]</a></sup></p>
                <h3>Machine learning and applied engineering</h3>
                <p>His technical interests extended to neural network architectures, natural language processing, computer vision, model deployment and edge inference. His public experiments demonstrate work with image and text embeddings, human-reviewed dataset annotation and predictive models.<sup className="ref"><a href="#ref-17" aria-label="Reference 17">[17]</a></sup><sup className="ref"><a href="#ref-18" aria-label="Reference 18">[18]</a></sup><sup className="ref"><a href="#ref-19" aria-label="Reference 19">[19]</a></sup><sup className="ref"><a href="#ref-22" aria-label="Reference 22">[22]</a></sup></p>
                <h3>Research and technical leadership</h3>
                <p>His later work increasingly combined AI engineering with technical product management, research direction and company leadership. The current corporate leadership pages identify him as the founder and chief executive officer of both Olyxee and Blackroid.<sup className="ref"><a href="#ref-1" aria-label="Reference 1">[1]</a></sup><sup className="ref"><a href="#ref-2" aria-label="Reference 2">[2]</a></sup><sup className="ref"><a href="#ref-3" aria-label="Reference 3">[3]</a></sup></p>
              </section>

              <section id="entrepreneurship" aria-labelledby="entrepreneurship-heading">
                <h2 id="entrepreneurship-heading">Entrepreneurship</h2>
                <h3>Olyxee</h3>
                <p>Olyxee is a South African research and infrastructure company investigating fundamental questions in intelligent computing. Scofield leads the company as founder and CEO. Its stated research direction combines machine intelligence, explicit reasoning, adaptation and the development of computational systems for practical use.<sup className="ref"><a href="#ref-1" aria-label="Reference 1">[1]</a></sup><sup className="ref"><a href="#ref-7" aria-label="Reference 7">[7]</a></sup></p>
                <p>Its product portfolio includes <a href="https://orgni.olyxee.com/">Orgni</a>, which focuses on organisational context and operational intelligence, and <a href="https://freightics.olyxee.com/">Freightics</a>, a freight-management platform. Olyxee's 2026 customer story describes collaboration with FreightShift International Logistics on connected logistics information and coordination.<sup className="ref"><a href="#ref-7" aria-label="Reference 7">[7]</a></sup><sup className="ref"><a href="#ref-8" aria-label="Reference 8">[8]</a></sup></p>
                <h3>Blackroid</h3>
                <p>Blackroid combines specialist expertise and artificial intelligence to address organisational, operational and engineering challenges. Scofield is identified on its leadership page as founder and CEO.<sup className="ref"><a href="#ref-2" aria-label="Reference 2">[2]</a></sup><sup className="ref"><a href="#ref-6" aria-label="Reference 6">[6]</a></sup></p>
                <p>On 23 November 2026, Olyxee announced a strategic alignment with Blackroid. The organisations retained distinct responsibilities: Olyxee concentrates on scientific research and computing infrastructure, while Blackroid focuses on translating engineering and AI capabilities into business services and commercial outcomes.<sup className="ref"><a href="#ref-5" aria-label="Reference 5">[5]</a></sup><sup className="ref"><a href="#ref-7" aria-label="Reference 7">[7]</a></sup></p>
              </section>

              <section id="research" aria-labelledby="research-heading">
                <h2 id="research-heading">Research and innovation</h2>
                <p>Scofield's research interests include the mathematical and computational foundations of intelligence, neuro-symbolic architectures, representation learning, reinforcement learning, autonomous adaptation, and verifiable computation. His existing public experiments examine how neural models represent information across images and language; his technical commentary also discusses self-supervised vision and semantic drift during repeated language-model transformations.<sup className="ref"><a href="#ref-1" aria-label="Reference 1">[1]</a></sup><sup className="ref"><a href="#ref-17" aria-label="Reference 17">[17]</a></sup><sup className="ref"><a href="#ref-18" aria-label="Reference 18">[18]</a></sup><sup className="ref"><a href="#ref-24" aria-label="Reference 24">[24]</a></sup><sup className="ref"><a href="#ref-25" aria-label="Reference 25">[25]</a></sup></p>
                <h3>FinIR and deterministic financial computation</h3>
                <p>On 4 September 2026, Scofield and Alisha Fatima published a technical release introducing FinIR, a finance-aware intermediate representation and execution runtime. FinIR separates the interpretation of financial instructions from the execution of typed, traceable calculations. Its implementation includes dependency analysis and incremental recomputation.<sup className="ref"><a href="#ref-9" aria-label="Reference 9">[9]</a></sup><sup className="ref"><a href="#ref-10" aria-label="Reference 10">[10]</a></sup></p>
                <p>In the published synthetic 1,000-turn, six-node experiment, incremental execution reduced recomputations from 6,000 to 3,600 (40%). The comparison used the same runtime with and without a retained cache. The result is specific to that experimental workload and is not evidence of a general production performance advantage.<sup className="ref"><a href="#ref-9" aria-label="Reference 9">[9]</a></sup></p>
                <p>The project is publicly available through GitHub and the Python Package Index. Associated resources include FinIR-Intent and the FinIR-IntentBench dataset on Hugging Face.<sup className="ref"><a href="#ref-10" aria-label="Reference 10">[10]</a></sup><sup className="ref"><a href="#ref-11" aria-label="Reference 11">[11]</a></sup><sup className="ref"><a href="#ref-12" aria-label="Reference 12">[12]</a></sup><sup className="ref"><a href="#ref-13" aria-label="Reference 13">[13]</a></sup></p>
                <h3>Ongoing research</h3>
                <p>His stated research agenda also includes autonomous knowledge formation and Double-Loop Reinforcement Learning, an exploratory framework for diagnosing and adapting agent strategies. This is an ongoing research direction, not a completed or independently validated technique.<sup className="ref"><a href="#ref-5" aria-label="Reference 5">[5]</a></sup><sup className="ref"><a href="#ref-26" aria-label="Reference 26">[26]</a></sup></p>
              </section>

              <section id="awards" aria-labelledby="awards-heading">
                <h2 id="awards-heading">Awards and recognition</h2>
                <p>On 13 November 2026, Olyxee was among the organisations recognised in the <strong>Best AI Research and Innovation</strong> category at the South African AI Awards, held at The Galleria Arena and Conference Centre in Sandton. The award organiser's public results identify Olyxee and Lethabo Scofield. The recognition was awarded to the company, not as a separate individual prize.<sup className="ref"><a href="#ref-14" aria-label="Reference 14">[14]</a></sup><sup className="ref"><a href="#ref-15" aria-label="Reference 15">[15]</a></sup></p>
                <p>The award acknowledges Olyxee's research and development work during its early growth. Scofield's indexed professional profile additionally records an artificial intelligence recognition from the University of Johannesburg in November 2024, but the precise nature of that entry is not publicly documented; accordingly it is not described as a separate competitive award.<sup className="ref"><a href="#ref-3" aria-label="Reference 3">[3]</a></sup></p>
              </section>

              <section id="projects" aria-labelledby="projects-heading">
                <h2 id="projects-heading">Projects and technical contributions</h2>
                <p>His public repositories and articles document research-oriented prototypes, applied engineering projects and open-source software. Selected examples are listed below; experimental projects are not presented as deployed commercial systems.<sup className="ref"><a href="#ref-16" aria-label="Reference 16">[16]</a></sup></p>
                <ul className="projects-list">
                  <li><strong><a href="https://github.com/Olyxee/FinIR">FinIR</a></strong>
                  <p>Open-source financial computation runtime, co-authored with Alisha Fatima.<sup className="ref"><a href="#ref-9" aria-label="Reference 9">[9]</a></sup><sup className="ref"><a href="#ref-10" aria-label="Reference 10">[10]</a></sup></p>
                  </li>
                  <li><strong><a href="https://github.com/Lethabo-Scofield/multimodal-embeddings">Multimodal embeddings</a></strong>
                  <p>An experiment connecting images and text in a shared representation space. The associated article explores vision-language alignment inspired by CLIP and ALBEF.<sup className="ref"><a href="#ref-17" aria-label="Reference 17">[17]</a></sup><sup className="ref"><a href="#ref-18" aria-label="Reference 18">[18]</a></sup></p>
                  </li>
                  <li><strong><a href="https://github.com/Lethabo-Scofield/Automated-Data-Annotation">Automated data annotation</a></strong>
                  <p>A computer-vision workflow combining automated YOLOv8 detections with human verification for dataset annotation.<sup className="ref"><a href="#ref-19" aria-label="Reference 19">[19]</a></sup><sup className="ref"><a href="#ref-20" aria-label="Reference 20">[20]</a></sup></p>
                  </li>
                  <li><strong><a href="https://github.com/Lethabo-Scofield/Cybersecurity-AI-Model">Guardrail Sentinel</a></strong>
                  <p>A hackathon prototype investigating machine-learning-based detection of prompt injection attempts in language models.<sup className="ref"><a href="#ref-21" aria-label="Reference 21">[21]</a></sup></p>
                  </li>
                  <li><strong><a href="https://github.com/Lethabo-Scofield/Saleslead-ML-Model">Car Lead Conversion Prediction</a></strong>
                  <p>An applied machine learning project exploring conversion probability and lead prioritisation.<sup className="ref"><a href="#ref-22" aria-label="Reference 22">[22]</a></sup></p>
                  </li>
                  <li><strong><a href="https://github.com/Lethabo-Scofield/stateful-sequence-model">Stateful Sequence Model</a></strong>
                  <p>A public repository for sequence-model experimentation. No benchmark or performance claim is made here.<sup className="ref"><a href="#ref-23" aria-label="Reference 23">[23]</a></sup></p>
                  </li>
                </ul>

              </section>

              <section id="references" aria-labelledby="references-heading">
                <h2 id="references-heading">References and external links</h2>
                <p className="note">The references distinguish official independent award records, public technical artefacts, company announcements, self-published profiles and information supplied by the subject. Employment dates and the exact degree title remain unresolved in the public record; unverified publications, awards and quantitative business claims are omitted.</p>
                <h3>External profiles and organisations</h3>
                <ul className="external-links">
                  <li><a href="https://www.linkedin.com/in/lethabo-scofield-17b37a257/">LinkedIn</a></li>
                  <li><a href="https://github.com/Lethabo-Scofield">GitHub</a></li>
                  <li><a href="https://pypi.org/user/Lethabo-Scofield/">PyPI</a></li>
                  <li><a href="https://www.olyxee.com/">Olyxee</a></li>
                  <li><a href="https://www.blackroid.com/">Blackroid</a></li>
                </ul>
                <h3>Source notes</h3>
                <ol className="source-list">
                  <li id="ref-1"><a href="https://www.olyxee.com/about">Olyxee. About Olyxee.</a><span className="source-type">Company source · leadership and research mission</span></li>
                  <li id="ref-2"><a href="https://www.blackroid.com/leadership">Blackroid. Leadership.</a><span className="source-type">Company source · leadership</span></li>
                  <li id="ref-3"><a href="https://www.linkedin.com/in/lethabo-scofield-17b37a257/">Lethabo Scofield. LinkedIn professional profile.</a><span className="source-type">Professional profile · self-reported education and credentials</span></li>
                  <li id="ref-4"><a href="https://www.signalhire.com/profiles/lethabo-innocent-scofield/236619415">SignalHire. Lethabo Scofield professional directory.</a><span className="source-type">Third-party directory · employment associations and field of study; dates not independently verified</span></li>
                  <li id="ref-5"><a href="https://www.olyxee.com/research/news/olyxee-and-blackroid-advance-intelligent-computing">Olyxee. Olyxee and Blackroid Unite Research and Enterprise Expertise to Advance Intelligent Computing.</a><span className="source-type">Company announcement · November 2026</span></li>
                  <li id="ref-6"><a href="https://www.blackroid.com/">Blackroid. Corporate website.</a><span className="source-type">Company source · business services</span></li>
                  <li id="ref-7"><a href="https://www.olyxee.com/">Olyxee. Corporate website.</a><span className="source-type">Company source · research and product portfolio</span></li>
                  <li id="ref-8"><a href="https://www.olyxee.com/stories/freightshift">Olyxee. One operational view across a fragmented freight network.</a><span className="source-type">Company customer story · May 2026</span></li>
                  <li id="ref-9"><a href="https://www.olyxee.com/research/finir">Lethabo Scofield and Alisha Fatima. Introducing FinIR.</a><span className="source-type">Technical research release · 4 September 2026</span></li>
                  <li id="ref-10"><a href="https://github.com/Olyxee/FinIR">Olyxee. FinIR source repository.</a><span className="source-type">Open-source technical record</span></li>
                  <li id="ref-11"><a href="https://pypi.org/project/finir/">Python Package Index. FinIR.</a><span className="source-type">Public package registry</span></li>
                  <li id="ref-12"><a href="https://huggingface.co/Olyxee/FinIR-Intent">Hugging Face. FinIR-Intent.</a><span className="source-type">Public model repository</span></li>
                  <li id="ref-13"><a href="https://huggingface.co/datasets/Olyxee/FinIR-IntentBench">Hugging Face. FinIR-IntentBench.</a><span className="source-type">Public evaluation dataset</span></li>
                  <li id="ref-14"><a href="https://southafricanaiawards.co.za/winners/">South African AI Awards. 2026 winners.</a><span className="source-type">Independent official award organiser · 13 November 2026</span></li>
                  <li id="ref-15"><a href="https://www.olyxee.com/research/news/olyxee-wins-best-ai-research-and-innovation-2026">Olyxee. Olyxee wins Best AI Research and Innovation.</a><span className="source-type">Company announcement · November 2026</span></li>
                  <li id="ref-16"><a href="https://github.com/Lethabo-Scofield">Lethabo Scofield. GitHub profile.</a><span className="source-type">Public portfolio · repository ownership</span></li>
                  <li id="ref-17"><Link href="/blogs/multimodal-embedding">Lethabo Scofield. Multimodal Embedding Generator.</Link><span className="source-type">Personal technical article</span></li>
                  <li id="ref-18"><a href="https://github.com/Lethabo-Scofield/multimodal-embeddings">Lethabo Scofield. Multimodal neural network: images and language.</a><span className="source-type">Public experimental repository</span></li>
                  <li id="ref-19"><Link href="/blogs/Object-Annotation">Lethabo Scofield. Deep Learning for Computer Vision: Human in the Loop Annotation.</Link><span className="source-type">Personal technical article</span></li>
                  <li id="ref-20"><a href="https://github.com/Lethabo-Scofield/Automated-Data-Annotation">Lethabo Scofield. Automated Data Annotation.</a><span className="source-type">Public project repository</span></li>
                  <li id="ref-21"><a href="https://github.com/Lethabo-Scofield/Cybersecurity-AI-Model">Lethabo Scofield. Guardrail Sentinel.</a><span className="source-type">Public prototype repository</span></li>
                  <li id="ref-22"><a href="https://github.com/Lethabo-Scofield/Saleslead-ML-Model">Lethabo Scofield. Car Lead Conversion Prediction.</a><span className="source-type">Public project repository</span></li>
                  <li id="ref-23"><a href="https://github.com/Lethabo-Scofield/stateful-sequence-model">Lethabo Scofield. Stateful Sequence Model.</a><span className="source-type">Public experimental repository</span></li>
                  <li id="ref-24"><a href="https://www.linkedin.com/posts/lethabo-scofield-17b37a257_ai-computervision-deeplearning-activity-7414585882328055808-en-4">Lethabo Scofield. V-JEPA architecture exploration.</a><span className="source-type">Personal technical post</span></li>
                  <li id="ref-25"><a href="https://www.linkedin.com/posts/lethabo-scofield-17b37a257_airesearch-llm-machinelearning-activity-7456319030287716353-C89J">Lethabo Scofield. Progressive semantic drift in LLMs.</a><span className="source-type">Personal research commentary</span></li>
                  <li id="ref-26">Lethabo Scofield. Career and education details supplied for this biography.<span className="source-type">Subject-supplied account · secondary school, career sequence and ongoing research; exact employment dates and qualification title not independently established</span></li>
                </ol>

              </section>

            </div>

          </div>

        </article>

      </main>

      <footer className="site-foot">

        <div className="wrap">
          <span><Link href="/">Lethabo (Scofield)</Link> © 2026</span>
          <nav className="foot-links" aria-label="Legal">
            <Link href="/#/legal/terms">Terms of service</Link><Link href="/#/legal/privacy">Privacy notice</Link>
          </nav>

        </div>

      </footer>
    </div>
  );
}
