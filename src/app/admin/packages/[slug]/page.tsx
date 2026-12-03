import PackageEditorClient from "@/components/admin/PackageEditorClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function AdminPackageEditPage({ params }: PageProps) {
  const { slug } = await params;
  return <PackageEditorClient slug={slug} />;
}
