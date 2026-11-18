export default function Loading() {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-[#F3EEE3]"
      aria-busy="true"
      aria-label="Loading Zevenly Systems"
    >
      <div className="w-8 h-8 rounded-full border-2 border-[#D9541E] border-t-transparent animate-spin" />
    </div>
  );
}