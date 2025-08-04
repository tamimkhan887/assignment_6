import { useLoaderData } from "react-router";
import { getItemLS } from "../../lsctl/LsCtl";
import ReadBook from "../ReadBook/ReadBook";

const ReadBooks = () => {
    const lsIds = getItemLS();
    const datas = useLoaderData();

    const readbooks =  datas.filter(data => lsIds.includes(data.id))
    return (
        <div className="mt-8">
            <div className="flex flex-col gap-6 mb-40">
                {
                    readbooks.map(readbook => <ReadBook readBook={readbook} key={readbook.id}></ReadBook>)
                }
            </div>
        </div>
    );
};

export default ReadBooks;