import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const GeneratedText = ({ text }: { text: string }) => {
  return (
    <div className=" flex flex-col gap-6 items-center justify-center shadow-lg bg-amber-50 py-3 rounded-2xl mb-5 text-base sm:text-lg md:text-xl text-gray-600 w-full px-4 md:px-6 lg:px-10">
      <h2 className="bg-linear-to-r from-orange-400 to-orange-800 bg-clip-text text-transparent text-xl sm:text-2xl font-semibold">
        Generated Text 👇
      </h2>
      <Markdown remarkPlugins={[remarkGfm]}>{text || ''}</Markdown>
    </div>
  );
};
export default GeneratedText;
