export default function Skeleton() {
  return (
    <output className="block max-w-sm animate-pulse">
      <span className="mb-4 block h-2.5 w-48 rounded-full bg-gray-200 dark:bg-gray-700"></span>
      <span className="mb-2.5 block h-2 max-w-[360px] rounded-full bg-gray-200 dark:bg-gray-700"></span>
      <span className="mb-2.5 block h-2 rounded-full bg-gray-200 dark:bg-gray-700"></span>
      <span className="mb-2.5 block h-2 max-w-[330px] rounded-full bg-gray-200 dark:bg-gray-700"></span>
      <span className="mb-2.5 block h-2 max-w-[300px] rounded-full bg-gray-200 dark:bg-gray-700"></span>
      <span className="block h-2 max-w-[360px] rounded-full bg-gray-200 dark:bg-gray-700"></span>
      <span className="sr-only">Betöltés</span>
    </output>
  );
}
