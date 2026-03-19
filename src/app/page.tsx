import BlueButton from "@/components/BlueButton";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white gap-8">
      <h1 className="text-6xl font-extrabold tracking-tight text-gray-900">
        Hello
      </h1>
      <BlueButton label="Say Hello" />
    </main>
  );
}
