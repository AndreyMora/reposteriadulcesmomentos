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

export function LoginForm({
	className,
	disabled = false,
	...props
}) {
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
						<a href="#" className="ml-auto text-sm underline-offset-4 hover:underline">
                            ¿Olvidaste tu contraseña?
						</a>
					</div>
					<Input
						id="password"
						name="password"
						type="password"
						required
						disabled={disabled}
						className="bg-background"/>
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
