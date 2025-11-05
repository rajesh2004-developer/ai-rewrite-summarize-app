import { useActionState, useState } from 'react';
import { rewrite, summerize } from '../actions/';
import GeneratedText from './GeneratedText';

const Form = () => {
  const [isSummerize, setIsSummerize] = useState<boolean>(false);
  const [formState, formAction, isPending] = useActionState(
    isSummerize ? summerize : rewrite,
    null
  );
  const [textAreaValue, setTextAreaValue] = useState<string>('');
  console.log(formState?.data);

  return (
    <main className="px-4 sm:px-10 mt-10 flex flex-col items-center justify-center w-full gap-10">
      <form
        className="flex flex-col items-center bg-amber-100 rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 gap-5 w-full max-w-7xl"
        action={formAction}
      >
        <textarea
          name="paragraph"
          id="paragraph"
          placeholder="Please, paste some text to summarize or rewrite"
          className="w-full min-h-[16rem] sm:min-h-[18rem] md:min-h-[20rem] lg:min-h-[24rem] text-center bg-white rounded-2xl p-3 sm:p-4 md:p-6 shadow-md resize-y"
          value={textAreaValue}
          onChange={(e) => setTextAreaValue(e.target.value)}
        />
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-10 justify-center w-full px-2 sm:px-5">
          <button
            type="submit"
            className="w-full sm:w-auto px-5 py-2 text-lg sm:text-xl md:text-2xl rounded-md border-orange-400 border-2 bg-white hover:text-white hover:bg-orange-500 cursor-pointer disabled:opacity-50"
            disabled={isPending}
            onClick={() => setIsSummerize(true)}
          >
            Summerize
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="w-full sm:w-auto px-5 py-2 text-lg sm:text-xl md:text-2xl rounded-md border-orange-400 border-2 bg-white hover:text-white hover:bg-orange-500 cursor-pointer disabled:opacity-50"
            onClick={() => setIsSummerize(false)}
          >
            Rewrite
          </button>
        </div>
      </form>
      {formState && <GeneratedText text={formState?.data?.data} />}
    </main>
  );
};
export default Form;
