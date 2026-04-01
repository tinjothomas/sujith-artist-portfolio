export const metadata = {
  title: "Next.js Sanity Studio",
  description: "Manage your portfolio content here",
};

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
