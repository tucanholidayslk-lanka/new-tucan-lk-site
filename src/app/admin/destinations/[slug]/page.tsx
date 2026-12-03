import DestinationEditorClient from "@/components/admin/DestinationEditorClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function AdminDestinationEditPage({ params }: PageProps) {
  const { slug } = await params;
  return <DestinationEditorClient slug={slug} />;
}
