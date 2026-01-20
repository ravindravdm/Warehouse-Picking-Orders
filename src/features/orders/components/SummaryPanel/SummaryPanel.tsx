import type { OrdersSummary } from '../../types/order';
import SummaryCard from '../../../../components/molecules/SummaryCard/SummaryCard';
import './SummaryPanel.css';

interface SummaryPanelProps {
    summary: OrdersSummary
}

const SummaryPanel = ({ summary }: SummaryPanelProps) => {
    return (
        <section className="summary-panel">
            <div className="summary-cards">
                <SummaryCard label="Total Orders" value={summary.total} />
                <SummaryCard label="Pending" value={summary.pending} variant="pending" />
                <SummaryCard label="Picking" value={summary.picking} variant="picking" />
                <SummaryCard label="Done" value={summary.done} variant="done" />
                <SummaryCard label="Items" value={summary.itemsWaiting} />
            </div>
        </section>
    );
};

export default SummaryPanel;
