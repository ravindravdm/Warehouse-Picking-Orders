import type { OrdersSummary } from '@features/orders/types/order';
import { SUMMARY_CARDS } from '@features/orders/constants/constants';
import SummaryCard from '@components/molecules/SummaryCard/SummaryCard';
import './SummaryPanel.css';

interface SummaryPanelProps {
    summary: OrdersSummary
}

const SummaryPanel = ({ summary }: SummaryPanelProps) => {
    return (
        <section className="summary-panel">
            <div className="summary-cards">
                {SUMMARY_CARDS.map((card) => (
                    <SummaryCard
                        key={card.key}
                        label={card.label}
                        value={summary[card.key]}
                        variant={card.variant}
                    />
                ))}
            </div>
        </section>
    );
};

export default SummaryPanel;
