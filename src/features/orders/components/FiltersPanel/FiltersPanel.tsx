import type { FilterPanelProps } from '../../types/order';
import Select from '../../../../components/atoms/Select/Select';
import type { SelectOption } from '../../../../components/atoms/Select/Select';
import './FiltersPanel.css';

const FiltersPanel = ({
    orderStatusFilter,
    sortBy,
    onOrderStatusChange,
    onSortChange,
}: FilterPanelProps) => {
    const sortOptions: SelectOption[] = [
        { value: 'PRIORITY', label: 'Priority ▼' },
        { value: 'CREATED_AT', label: 'Created At ▼' }
    ];

    return (
        <section className="filters-panel">
            <div className="filters-controls">
                <div className="filter-group">
                    <label className="filter-label">Status Filter:</label>
                    <div className="filter-buttons">
                        <button
                            type="button"
                            className={`btn btn-filter ${orderStatusFilter === 'ALL' ? 'active' : ''}`}
                            onClick={() => onOrderStatusChange('ALL')}
                        >
                            All
                        </button>
                        <button
                            type="button"
                            className={`btn btn-filter ${orderStatusFilter === 'PENDING' ? 'active' : ''}`}
                            onClick={() => onOrderStatusChange('PENDING')}
                        >
                            Pending
                        </button>
                        <button
                            type="button"
                            className={`btn btn-filter ${orderStatusFilter === 'PICKING' ? 'active' : ''}`}
                            onClick={() => onOrderStatusChange('PICKING')}
                        >
                            Picking
                        </button>
                        <button
                            type="button"
                            className={`btn btn-filter ${orderStatusFilter === 'DONE' ? 'active' : ''}`}
                            onClick={() => onOrderStatusChange('DONE')}
                        >
                            Done
                        </button>
                    </div>
                </div>

                <div className="filter-group">
                    <label className="filter-label" htmlFor="sort-select">Sort By:</label>
                    <Select
                        id="sort-select"
                        value={sortBy}
                        options={sortOptions}
                        onChange={(value) => onSortChange(value as any)}
                    />
                </div>
            </div>
        </section>
    );
};

export default FiltersPanel;
