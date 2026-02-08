export default function Button({
    children,
    variant = 'primary',
    className = '',
    ...props
}) {
    const baseStyles = {
        padding: '0.75rem 1.5rem',
        borderRadius: '6px',
        fontWeight: '500',
        fontSize: '0.95rem',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        border: '1px solid transparent',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
    };

    const variants = {
        primary: {
            backgroundColor: 'var(--accent-primary)',
            color: '#000',
            border: '1px solid var(--accent-primary)',
        },
        secondary: {
            backgroundColor: 'transparent',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-color)',
        },
        ghost: {
            backgroundColor: 'transparent',
            color: 'var(--text-primary)',
            border: '1px solid transparent',
        },
        outline: {
            backgroundColor: 'transparent',
            color: 'var(--accent-primary)',
            border: '1px solid var(--accent-primary)',
        }
    };

    // Inline styles for simplicity in this specific file, normally would use CSS classes
    // But given standard CSS requirement, let's use a mix or just style attribute for dynamic prop
    // Actually, let's stick to CSS modules or formatted objects.

    return (
        <button
            style={{
                ...baseStyles,
                ...variants[variant],
            }}
            className={className}
            {...props}
        >
            {children}
        </button>
    );
}
