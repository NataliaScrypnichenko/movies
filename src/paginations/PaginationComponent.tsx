import { useSearchParams } from "react-router-dom";

type PropsType = {
    totalPages: number;
};

const PaginationComponent = ({totalPages}: PropsType) => {

    const [query, setQuery] = useSearchParams({page: '1'});
   //отримаю номер поточної сторінки з адресного рядка браузера і перетворюю його на число.і перша сторінка по замовчу
    const currentPage = Number(query.get('page') || 1);


    console.log(currentPage);
    console.log(totalPages);
    return (
        <div>
            <button
                disabled={currentPage === 1}
                onClick={() => {
                    setQuery({
                        query: query.get("query") || ""
                        ,page: (currentPage - 1).toString()});
                }}
            >
                Prev
            </button>

            <button
                disabled={totalPages === 0 || currentPage >= totalPages}
                onClick={() => {
                    if (currentPage < totalPages) {
                        setQuery({
                            query: query.get("query") || "",
                            page: (currentPage + 1).toString()
                        });
                    }
                }}
            >
                Next
            </button>
        </div>
    );
};

export default PaginationComponent;
