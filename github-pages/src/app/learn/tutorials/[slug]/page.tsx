import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonBody } from "@/components/learning/lesson-body";
import { tutorials } from "@/lib/learning/tutorials";
import { readTutorialBlocks } from "@/lib/learning/tutorial-markdown.mjs";

type TutorialProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return tutorials.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: TutorialProps): Promise<Metadata> {
  const { slug } = await params;
  const tutorial = tutorials.find((entry) => entry.slug === slug);
  return { title: tutorial?.title ?? "Tutorial", description: tutorial?.summary };
}

export default async function TutorialPage({ params }: TutorialProps) {
  const { slug } = await params;
  const tutorial = tutorials.find((entry) => entry.slug === slug);
  const file = `/learning/tutorials/${slug}.md`;
  if (!tutorial) notFound();
  const blocks = readTutorialBlocks(file);

  return <main id="lesson-main" className="course-home" style={{ maxWidth: 850 }}>
    <article className="lesson-article">
      <div className="course-breadcrumb"><a href="/learn/siesta#tutorials">Computational materials</a><span>/</span><span>Tutorials</span></div>
      <header className="lesson-header">
        <p className="course-small-label">{tutorial.category}</p>
        <h1>{tutorial.title}</h1>
        <p>{tutorial.summary}</p>
        <a href={file} download>Download this tutorial as Markdown</a>
        {slug === "timn2o4-band-structure-dos" && <p><a href="/learning/tutorials/TiMn2O4_QE_Inputs.zip" download>Download all Quantum ESPRESSO inputs (ZIP)</a></p>}
      </header>
      <LessonBody blocks={blocks} />
    </article>
  </main>;
}
