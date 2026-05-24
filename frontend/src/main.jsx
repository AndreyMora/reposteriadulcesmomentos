import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from '@/context/AuthContext.jsx'
import { setAuthContext } from '@/lib/axios-client.js'
import { TooltipProvider } from "@/components/ui/tooltip.jsx"
import {Toaster} from "@/components/ui/sonner.jsx";
import { ThemeProvider } from '@/components/theme-provider.jsx'

// Crear cliente de Query
const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			retry: 1,
			staleTime: 1000 * 60 * 5
		}
	}
})

createRoot(document.getElementById('root')).render(
	<StrictMode>
		<ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
		<AuthProvider>
			<QueryClientProvider client={queryClient}>
				<TooltipProvider>
					<App />
					<Toaster/>
				</TooltipProvider>
			</QueryClientProvider>
		</AuthProvider>
		</ThemeProvider>
	</StrictMode>,
)
