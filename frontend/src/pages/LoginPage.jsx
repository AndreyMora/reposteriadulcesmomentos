import {useEffect, useState} from 'react'
import {useNavigate} from 'react-router-dom'
import {useAuth} from '@/context/AuthContext'
import {useLogin} from '@/hooks/useLogin'
import {LoginForm} from '@/components/login-form'
import { GalleryVerticalEnd } from "lucide-react";
import cupckaeimg from '@/assets/repostería-2-e1590589381790 (Editado).jpg'

export function LoginPage() {
    const navigate = useNavigate()
    const {isAuthenticated} = useAuth()
    const {login, isPending} = useLogin()
    const [isLoading, setIsLoading] = useState(false)

    // Si ya está autenticado, redirigir al dashboard
    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard', {replace: true})
        }
    }, [isAuthenticated, navigate])

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)

        const formData = new FormData(e.target)
        const email = formData.get('email')
        const password = formData.get('password')

        login(
            {email, password},
            {
                onSuccess: () => {
                    navigate('/dashboard', {replace: true})
                },
                onSettled: () => {
                    setIsLoading(false)
                }
            }
        )
    }

    return (
    <div className="grid min-h-svh lg:grid-cols-2">
        <div className="relative hidden bg-muted lg:block">
            <img
                src={cupckaeimg}
                alt="Image"
                className="w-full h-screen object-cover"
            />
        </div>
        <div className="flex flex-col gap-4 p-6 md:p-10">
            <div className="flex justify-center gap-2 md:justify-start">
                <a href="#" className="flex items-center gap-2 font-medium">
                    <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
                        <GalleryVerticalEnd className="size-4" />
                    </div>
                    Acme Inc.
                </a>
            </div>
            <div className="flex flex-1 items-center justify-center">
                <div className="w-full max-w-xs">
                    <LoginForm onSubmit={handleSubmit} disabled={isPending || isLoading}/>
                </div>
            </div>
        </div>
    </div>
    )
}

