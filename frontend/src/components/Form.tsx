import { useActionState } from 'react';

// const [] = useActionState()

const Form = () => {
  return (
    <main className="px-10 mt-10 flex items-center justify-center w-full">
      <form className="flex flex-col items-center bg-amber-100 rounded-2xl shadow-2xl p-3 gap-5">
        <textarea
          name="paragraph"
          id="paragraph"
          placeholder="Please, paste some text to summerize or rewrite"
          className="min-w-md sm:min-w-lg md:min-w-2xl lg:min-w-6xl min-h-64 text-center bg-white rounded-2xl p-2 md:p-4 shadow-md"
        />
        <div className="flex items-center gap-10 justify-center w-full px-5">
          <button
            type="submit"
            className="px-5 py-2 text-xl md:text-2xl rounded-md border-orange-400 border-2 bg-white hover:text-white hover:bg-orange-500 cursor-pointer"
          >
            Summerize
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-xl md:text-2xl rounded-md border-orange-400 border-2 bg-white hover:text-white hover:bg-orange-500 cursor-pointer"
          >
            Rewrite
          </button>
        </div>
      </form>
    </main>
  );
};
export default Form;
