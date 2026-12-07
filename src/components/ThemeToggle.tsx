import { useState, useEffect } from 'react';

const ThemeToggle = () => {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        // Check localStorage and system preference on mount
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

        const shouldBeDark = savedTheme === 'dark' || (!savedTheme && prefersDark);
        setIsDark(shouldBeDark);

        // Apply theme to HTML element and CSS variables
        if (shouldBeDark) {
            document.documentElement.classList.add('dark-mode');
        } else {
            document.documentElement.classList.remove('dark-mode');
        }

        // Inject CSS variables and styles
        injectGlobalStyles();
    }, []);

    const injectGlobalStyles = () => {
        const styleId = 'theme-toggle-styles';
        if (document.getElementById(styleId)) return;

        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = `
            :root {
                --bg-light: #ffffff;
                --bg-dark: #1a1a1a;
                --text-light: #333333;
                --text-dark: #ffffff;
                --accent-primary: #00C4B3;
                --accent-active: #1DE9B6;
                --toggle-bg-light: #e5e7eb;
                --toggle-bg-dark: #374151;
            }

            .dark-mode {
                --bg-color: var(--bg-dark);
                --text-color: var(--text-dark);
                --toggle-bg: var(--toggle-bg-dark);
            }

            html:not(.dark-mode) {
                --bg-color: var(--bg-light);
                --text-color: var(--text-light);
                --toggle-bg: var(--toggle-bg-light);
            }

            body {
                background-color: var(--bg-color);
                color: var(--text-color);
                transition: background-color 0.3s ease, color 0.3s ease;
            }

            * {
                transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
            }

            .dark-mode .bg-white {
                background-color: #1f2937 !important;
            }

            .dark-mode .text-clean-black {
                color: #f9fafb !important;
            }

            .dark-mode .bg-clean-gray {
                background-color: #111827 !important;
            }

            .dark-mode .shadow-sm {
                box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.3) !important;
            }

            .dark-mode .shadow-xl {
                box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2) !important;
            }

            @keyframes bounce {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.1); }
            }
        `;
        document.head.appendChild(style);
    };

    const toggleTheme = () => {
        const newTheme = !isDark;
        setIsDark(newTheme);

        // Save to localStorage
        localStorage.setItem('theme', newTheme ? 'dark' : 'light');

        // Apply to HTML element
        if (newTheme) {
            document.documentElement.classList.add('dark-mode');
        } else {
            document.documentElement.classList.remove('dark-mode');
        }
    };

    const toggleStyle = {
        position: 'relative' as const,
        width: '64px',
        height: '32px',
        background: isDark ? '#374151' : '#e5e7eb',
        borderRadius: '16px',
        border: 'none',
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        outline: 'none',
        overflow: 'hidden' as const,
        boxShadow: isDark 
            ? '0 0 20px rgba(29, 233, 182, 0.3)' 
            : '0 4px 12px rgba(0, 0, 0, 0.15)'
    };

    const knobStyle = {
        position: 'absolute' as const,
        top: '2px',
        left: isDark ? '34px' : '2px',
        width: '28px',
        height: '28px',
        background: isDark ? '#1DE9B6' : '#00C4B3',
        borderRadius: '50%',
        transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
        animation: isDark ? 'bounce 0.3s ease' : 'none'
    };

    const iconBaseStyle = {
        position: 'absolute' as const,
        top: '50%',
        transform: 'translateY(-50%)',
        fontSize: '16px',
        transition: 'all 0.3s ease',
        pointerEvents: 'none' as const
    };

    const sunStyle = {
        ...iconBaseStyle,
        left: '6px',
        opacity: isDark ? 0.3 : 1,
        filter: isDark 
            ? 'grayscale(1)' 
            : 'drop-shadow(0 0 8px rgba(255, 193, 7, 0.6))',
        transform: `translateY(-50%) ${isDark ? 'scale(0.8)' : 'scale(1)'}`
    };

    const moonStyle = {
        ...iconBaseStyle,
        right: '6px',
        opacity: isDark ? 1 : 0.3,
        filter: isDark 
            ? 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.6))' 
            : 'grayscale(1)',
        transform: `translateY(-50%) ${isDark ? 'scale(1)' : 'scale(0.8)'}`
    };

    return (
        <button
            style={toggleStyle}
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            type="button"
            onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = isDark 
                    ? '0 0 25px rgba(29, 233, 182, 0.4)' 
                    : '0 6px 16px rgba(0, 0, 0, 0.2)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = isDark 
                    ? '0 0 20px rgba(29, 233, 182, 0.3)' 
                    : '0 4px 12px rgba(0, 0, 0, 0.15)';
            }}
        >
            <div style={knobStyle} />
            <div style={sunStyle}>☀️</div>
            <div style={moonStyle}>🌙</div>
        </button>
    );
};

export default ThemeToggle;