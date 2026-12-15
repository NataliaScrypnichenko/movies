
type PropsType = {
    sort: boolean;
    onToggleSort: () => void;
    onSortChange: (order: string) => void;
};

const SortMovies = ({sort, onToggleSort, onSortChange}: PropsType) => {
    return (
        <div>
            {/* Кнопка відкриття та закриття списку */}
            <button onClick={onToggleSort}>
                Sort
            </button>

            {sort && (
                <div>
                    {/* Показую варіанти сортування, якщо список відкритий */}
                    <button onClick={() => onSortChange("desc")}>
                        descending
                    </button>

                    <button onClick={() => onSortChange("asc")}>
                        ascending
                    </button>
                </div>
            )}
        </div>
    );
};

export default SortMovies;

