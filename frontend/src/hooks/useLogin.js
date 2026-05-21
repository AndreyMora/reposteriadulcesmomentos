import { useMutation } from '@tanstack/react-query'
import { useAuth } from '@/context/AuthContext'
import { apiClient } from '@/lib/axios-client'
import { toast } from 'sonner'

export function useLogin() {
	const { setAuth } = useAuth()

	const mutation = useMutation({
		mutationFn: async ({ email, password }) => {
			const response = await apiClient.post('/auth/login', { email, password })
			return response.data
		},
		onSuccess: (data) => {
			// Guardar accessToken y user en contexto (y sessionStorage)
			setAuth(data.accessToken, data.user)
			toast.success('Bienvenido!', {position: "top-center"})
		},
		onError: (error) => {
			const message = error.response?.data?.message || 'Error al iniciar sesión'
			toast.error(message, {position: "top-center"})
		}
	})

	return {
		login: mutation.mutate,
		isPending: mutation.isPending,
		error: mutation.error,
		isError: mutation.isError
	}
}

