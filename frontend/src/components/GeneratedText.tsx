import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const GeneratedText = () => {
  return (
    <div className="px-10 mt-10 flex flex-col gap-6 items-center justify-center shadow-lg bg-amber-50 py-3 mx-10 md:mx-15 rounded-2xl mb-5 text-xl text-gray-600">
      <h2 className="bg-linear-to-r from-orange-400 to-orange-800 bg-clip-text text-transparent text-2xl">
        Generated Text 👇
      </h2>
      <Markdown remarkPlugins={[remarkGfm]}>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Pariatur
        dolorum atque hic asperiores veniam consectetur odio quibusdam itaque.
        Labore veniam vel sapiente? Doloribus esse explicabo eligendi
        praesentium nisi similique eveniet deserunt doloremque, quo repellendus
        ipsa. Voluptatem quisquam voluptates reiciendis facere velit repellendus
        ex at? Itaque asperiores ipsum numquam molestias vitae natus neque.
        Maiores aperiam quasi sapiente, officiis nemo exercitationem, beatae
        animi deleniti libero facilis voluptate eum tenetur earum! Magni
        voluptatibus velit, saepe, recusandae voluptates architecto dolores
        ducimus ipsa repudiandae sit quo perferendis eum molestias laboriosam
        porro at vero distinctio aperiam corrupti sint! Accusantium culpa
        expedita qui maiores nam itaque molestiae!
      </Markdown>
    </div>
  );
};
export default GeneratedText;
