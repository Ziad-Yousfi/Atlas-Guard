import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import './StatsCard.css';

const StatsCard = ({ title, value, icon: Icon, trend, trendValue, color = 'primary' }) => {
    const getTrendIcon = () => {
        if (trend === 'up') return <TrendingUp className="trend-icon up" />;
        if (trend === 'down') return <TrendingDown className="trend-icon down" />;
        return <Minus className="trend-icon neutral" />;
    };

    return (
        <div className={`stats-card stats-card--${color}`}>
            <div className="stats-card__header">
                <span className="stats-card__title">{title}</span>
                {Icon && (
                    <div className="stats-card__icon-container">
                        <Icon className="stats-card__icon" />
                    </div>
                )}
            </div>

            <div className="stats-card__body">
                <span className="stats-card__value">{value}</span>

                {(trend || trendValue) && (
                    <div className={`stats-card__trend ${trend}`}>
                        {getTrendIcon()}
                        {trendValue && <span>{trendValue}</span>}
                    </div>
                )}
            </div>

            <div className="stats-card__glow"></div>
        </div>
    );
};

export default StatsCard;
