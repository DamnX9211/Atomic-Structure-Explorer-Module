import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))',
					glow: 'hsl(var(--primary-glow))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))',
					glow: 'hsl(var(--accent-glow))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				// Atomic Particles
				electron: {
					DEFAULT: 'hsl(var(--electron))',
					glow: 'hsl(var(--electron-glow))'
				},
				proton: {
					DEFAULT: 'hsl(var(--proton))',
					glow: 'hsl(var(--proton-glow))'
				},
				neutron: {
					DEFAULT: 'hsl(var(--neutron))',
					glow: 'hsl(var(--neutron-glow))'
				},
				nucleus: {
					DEFAULT: 'hsl(var(--nucleus))',
					glow: 'hsl(var(--nucleus-glow))'
				},
				orbital: {
					DEFAULT: 'hsl(var(--orbital))',
					active: 'hsl(var(--orbital-active))'
				},
				// Educational UI
				'info-panel': 'hsl(var(--info-panel))',
				'info-border': 'hsl(var(--info-border))',
				highlight: 'hsl(var(--highlight))',
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				}
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				},
				// Atomic Animations
				'orbit-electron': {
					'0%': { transform: 'rotate(0deg)' },
					'100%': { transform: 'rotate(360deg)' }
				},
				'pulse-glow': {
					'0%, 100%': { 
						boxShadow: '0 0 20px hsl(var(--primary) / 0.5)',
						transform: 'scale(1)'
					},
					'50%': { 
						boxShadow: '0 0 40px hsl(var(--primary) / 0.8), 0 0 60px hsl(var(--primary) / 0.4)',
						transform: 'scale(1.05)'
					}
				},
				'float': {
					'0%, 100%': { transform: 'translateY(0px)' },
					'50%': { transform: 'translateY(-10px)' }
				},
				'electron-glow': {
					'0%, 100%': { 
						boxShadow: 'var(--glow-electron)',
						opacity: '0.8'
					},
					'50%': { 
						boxShadow: '0 0 30px hsl(var(--electron) / 0.8), 0 0 50px hsl(var(--electron) / 0.6)',
						opacity: '1'
					}
				},
				'proton-pulse': {
					'0%, 100%': { 
						boxShadow: 'var(--glow-proton)',
						transform: 'scale(1)'
					},
					'50%': { 
						boxShadow: '0 0 25px hsl(var(--proton) / 0.8), 0 0 45px hsl(var(--proton) / 0.5)',
						transform: 'scale(1.1)'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				// Atomic Animations
				'orbit-slow': 'orbit-electron 8s linear infinite',
				'orbit-fast': 'orbit-electron 4s linear infinite',
				'orbit-medium': 'orbit-electron 6s linear infinite',
				'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
				'float': 'float 4s ease-in-out infinite',
				'electron-glow': 'electron-glow 2s ease-in-out infinite',
				'proton-pulse': 'proton-pulse 2.5s ease-in-out infinite'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
