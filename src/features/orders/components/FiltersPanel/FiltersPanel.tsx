import type { FilterPanelProps, SortOptions } from '@features/orders/types/order';
import { ORDER_STATUS_OPTIONS, ORDER_STATUS_LABELS, SORT_OPTIONS } from '@features/orders/constants/constants';
import Select from '@components/atoms/Select/Select';
import './FiltersPanel.css';

const FiltersPanel = ({
    orderStatusFilter,
    sortBy,
    onOrderStatusChange,
    onSortChange,
}: FilterPanelProps) => {

    return (
        <section className="filters-panel">
            <div className="filters-controls">
                <div className="filter-group">
                    <label className="filter-label">Status Filter:</label>
                    <div className="filter-buttons">
                        {ORDER_STATUS_OPTIONS.map((status) => (
                            <button
                                key={status}
                                type="button"
                                className={`btn btn-filter ${orderStatusFilter === status ? 'active' : ''}`}
                                onClick={() => onOrderStatusChange(status)}
                            >
                                {ORDER_STATUS_LABELS[status]}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="filter-group">
                    <label className="filter-label" htmlFor="sort-select">Sort By:</label>
                    <Select
                        id="sort-select"
                        value={sortBy}
                        options={SORT_OPTIONS}
                        onChange={(value) => onSortChange(value as SortOptions)}
                    />
                </div>
            </div>
        </section>
    );
};

export default FiltersPanel;
