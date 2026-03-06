import Hero from "@/components/home/Hero"
import WebHostingPlan from "@/components/home/WebHostingPlan"

export default function HomePage() {
  return (
    <section className="minHeight">
      <Hero />
      <h2 
      style={{ 
        textAlign: 'center',
        marginTop: '2.5rem',
        fontSize: '1.875rem',
        fontWeight: 'bold',
        marginBottom: '2.5rem'
      }}>
        Choose Your Web Hosting Plan
      </h2>
      <div 
      style={{ 
        width: '100%',
        maxWidth: '1280px',
        margin: '1.75rem auto',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1.75rem'
      }}>
        <WebHostingPlan planType="starter" />
        <WebHostingPlan planType="professional" />
        <WebHostingPlan planType="enterprise" />
      </div>
    </section>
  )
}