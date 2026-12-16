import { useSearchParams } from "react-router-dom";
import "./PaginationComponent.css"

// Описую props, через які отримую загальну кількість сторінок.
type PropsType = {
    totalPages: number;
};

const PaginationComponent = ({totalPages}: PropsType) => {

    // Отримую параметри з URL і створюю можливість їх змінювати.
    const [query, setQuery] = useSearchParams({page: '1'});

   //отримаю номер поточної сторінки з адресного рядка браузера і перетворюю його на число.і перша сторінка по замовчу
    const currentPage = Number(query.get('page') || 1);

    // console.log(currentPage);
    // console.log(totalPages);

    return (
        <div className="pagination-container">

                {/*// Вимикаю кнопку Prev, якщо перебуваю на першій сторінці.*/}
            <button className="pagination-button"
                disabled={currentPage === 1}
                onClick={() => {
                    setQuery({
                        query: query.get("query") || ""
                        ,page: (currentPage - 1).toString()});
                }}
            >
                Prev
            </button>

               {/*// Вимикаю кнопку Next, якщо сторінок немає*/}
               {/* // або я вже перебуваю на останній сторінці.*/}
            <button   className="pagination-button"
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

