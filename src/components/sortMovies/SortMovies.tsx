import "./SortMovies.css"

// Описую властивості (props), які повинен отримати компонент.
type PropsType = {
    sort: boolean;
    onToggleSort: () => void;
    onSortChange: (order: string) => void;
};

const SortMovies = ({sort, onToggleSort, onSortChange}: PropsType) => {
    return (
        <div className="sort-container">
            {/* Кнопка відкриття та закриття списку */}
            <button className="sort-button" onClick={onToggleSort}>
                Sort
            </button>

            {sort && (
                <div  className="sort-options">
                    {/* Показую варіанти сортування, якщо список відкритий */}
                    <button className="sort-option-button" onClick={() => onSortChange("desc")}>
                        descending
                    </button>

                    <button className="sort-option-button" onClick={() => onSortChange("asc")}>
                        ascending
                    </button>
                </div>
            )}
        </div>
    );
};

export default SortMovies;


