import { TiTick } from 'react-icons/ti';
import styles from './WebHostingPlan.module.css';

interface WebHostingPlanProps {
  planType?: 'starter' | 'professional' | 'enterprise';
}

const WebHostingPlan = ({ planType = 'professional' }: WebHostingPlanProps) => {
  const getPlanContent = () => {
    switch(planType) {
      case 'starter':
        return {
          title: 'Starter',
          price: '$2.99/mo',
          discount: 'First Year Discount',
          features: ['1 Website', '50 GB SSD Storage', 'Weekly Backups']
        };
      case 'enterprise':
        return {
          title: 'Enterprise',
          price: '$9.99/mo',
          discount: 'Best Value',
          features: ['Unlimited Websites', '500 GB NVMe SSD', 'Real-time Backups']
        };
      default: // professional
        return {
          title: 'Professional',
          price: '$4.99/mo',
          discount: 'Save 10% Annually',
          features: ['Unlimited Websites', '100 GB NVMe SSD', 'Daily Backups']
        };
    }
  };

  const plan = getPlanContent();

  return (
    <div className={styles.planCard}>
      <h3 className={styles.planTitle}>{plan.title}</h3>
      <strong className={styles.planPrice}>{plan.price}</strong>
      <span className={styles.discountBadge}>{plan.discount}</span>

      <div className={styles.featuresSection}>
        <h5 className={styles.featuresTitle}>Everything You Need</h5>

        {plan.features.map((feature, index) => (
          <div key={index} className={styles.featureItem}>
            <TiTick className={styles.featureIcon} /> {feature}
          </div>
        ))}

        {/* المميزات الإضافية الثابتة */}
        <div className={styles.featureItem}>
          <TiTick className={styles.featureIcon} /> Free SSL Certificate
        </div>
        <div className={styles.featureItem}>
          <TiTick className={styles.featureIcon} /> Free Business Email
        </div>
      </div>

      <button className={styles.buyButton}>
        {planType === 'starter' ? 'Start Free Trial' : 'Get Started Now'}
      </button>
    </div>
  );
};

export default WebHostingPlan;