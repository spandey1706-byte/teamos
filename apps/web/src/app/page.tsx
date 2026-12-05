
import { TEAM_OS_VERSION } from "@teamos/shared";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold">
          TeamOS
        </h1>

        <p className="mt-4 text-gray-500">
          AI Operating System for Teams
        </p>

        <p className="mt-2 text-sm text-gray-400">
          Shared Package Version: {TEAM_OS_VERSION}
        </p>
      </div>
    </main>
  );
}
