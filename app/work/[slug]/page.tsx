import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies, caseStudyOrder, getCaseStudy, nextCaseStudy } from "@/lib/case-studies";
import { site } from "@/lib/content";
import CaseStudy from "@/components/CaseStudy";
import "../case-study.css";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Case study" };
  return {
    title: `${study.brand} — Case study · ${site.first} ${site.last}`,
    description: study.shortDescription,
  };
}

export default async function WorkPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  return <CaseStudy study={study} next={nextCaseStudy(slug)} index={caseStudyOrder.indexOf(slug)} />;
}
