import * as React from "react"
import {cn} from "@/lib/utils"
import {Button} from "@/components/ui/button"
import {
	Field,
	FieldDescription,
	FieldGroup,
	FieldLabel,
	FieldSeparator,
} from "@/components/ui/field"
import {Input} from "@/components/ui/input"
import { Eye, EyeOff } from "lucide-react"

export function LoginForm({
	className,
	disabled = false,
	...props
}) {
	const [showPassword, setShowPassword] = React.useState(false)

	return (
		<form className={cn("flex flex-col gap-6", className)} {...props}>
			<FieldGroup>
				<div className="flex flex-col items-center gap-1 text-center">
					<h1 className="text-2xl font-bold">Inicia sesión</h1>
					<p className="text-sm text-balance text-muted-foreground">
                        Ingresa tu correo y contraseña para acceder
					</p>
				</div>
				<Field>
					<FieldLabel htmlFor="email">Correo</FieldLabel>
					<Input
						id="email"
						name="email"
						type="email"
						placeholder="m@example.com"
						required
						disabled={disabled}
						className="bg-background"/>
				</Field>
				<Field>
					<div className="flex items-center">
						<FieldLabel htmlFor="password">Contraseña</FieldLabel>
					</div>
					<div className="relative">
						<Input
							id="password"
							name="password"
							type={showPassword ? "text" : "password"}
							required
							disabled={disabled}
							className="bg-background pr-10"
						/>
						<button
							type="button"
							onClick={() => setShowPassword(!showPassword)}
							className="absolute inset-y-0 right-0 flex items-center pr-3 text-muted-foreground hover:text-foreground focus:outline-none"
							disabled={disabled}
						>
							{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
						</button>
					</div>
					<a href="#" className="ml-auto text-sm underline-offset-4 hover:underline">
						¿Olvidaste tu contraseña?
					</a>
				</Field>
				<Field>
					<Button type="submit" disabled={disabled}>
						{disabled ? 'Iniciando sesión...' : 'Iniciar sesión'}
					</Button>
				</Field>

			</FieldGroup>
		</form>
	);
}
