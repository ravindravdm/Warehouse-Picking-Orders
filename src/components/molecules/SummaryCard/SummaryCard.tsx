import './SummaryCard.css';

interface SummaryCardProps {
    label: string;
    value: number;
    variant?: 'default' | 'pending' | 'picking' | 'done';
}

const SummaryCard = ({ label, value, variant = 'default' }: SummaryCardProps) => {
    const variantClass = variant !== 'default' ? `status-${variant}` : '';

    return (
        <div className={`summary-card ${variantClass}`.trim()}>
            <div className="summary-label">{label}</div>
            <div className="summary-value">{value}</div>
        </div>
    );
};

export default SummaryCard;
