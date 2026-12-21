export default function Loading() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-8 w-1/3 rounded bg-line" />
      <div className="h-24 rounded-xl bg-line" />
      <div className="h-24 rounded-xl bg-line" />
    </div>
  );
}