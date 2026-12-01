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
  const title = `${study.brand} Case Study - ${site.first} ${site.last}`;
  const image = study.heroImage.src ? [{ url: study.heroImage.src, alt: study.heroImage.alt }] : undefined;
  // Sharing a case study link shows that project's own cover
  return {
    title,
    description: study.shortDescription,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      type: "article",
      url: `/work/${slug}`,
      siteName: `${site.first} ${site.last}`,
      title,
      description: study.shortDescription,
      images: image,
    },
    twitter: { card: "summary_large_image", title, description: study.shortDescription, images: image },
  };
}

export default async function WorkPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  return <CaseStudy study={study} next={nextCaseStudy(slug)} index={caseStudyOrder.indexOf(slug)} />;
}
