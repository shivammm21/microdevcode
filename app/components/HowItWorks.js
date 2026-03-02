import styles from './HowItWorks.module.css';

export default function HowItWorks() {
    const steps = [
        {
            title: "Choose a Backend Problem",
            description: "Pick from real-world challenges like OTP services, auth systems, or high-performance APIs.",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                    <polyline points="10 9 9 9 8 9"></polyline>
                </svg>
            )
        },
        {
            title: "Build Real Services",
            description: "Write Spring Boot or Go services. Use Docker, Redis, and actual databases. No mock environments.",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 18 22 12 16 6"></polyline>
                    <polyline points="8 6 2 12 8 18"></polyline>
                </svg>
            )
        },
        {
            title: "Get Evaluated Like Production",
            description: "We test API correctness, performance (latency), and architectural decisions automatically.",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
            )
        }
    ];

    return (
        <section className={styles.section}>
            <div className={`container`}>
                <h2 className={styles.title}>How It Works</h2>
                <div className={styles.grid}>
                    {steps.map((step, index) => (
                        <div key={index} className={styles.card} data-step={`0${index + 1}`}>
                            <div className={styles.icon}>
                                {step.icon}
                            </div>
                            <div>
                                <h3 className={styles.cardTitle}>{step.title}</h3>
                                <p className={styles.cardText}>{step.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
