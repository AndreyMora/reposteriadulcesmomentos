import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const defaultValues = {
    nombre: "",
    contacto: "",
    telefono: "",
    correo: "",
    direccion: "",
};

export function ProveedoresForm({ proveedor, onSubmit, onCancel }) {
    const [formData, setFormData] = useState(defaultValues);

    useEffect(() => {
        if (proveedor) {
            setFormData({
                nombre: proveedor.nombre || "",
                contacto: proveedor.contacto || "",
                telefono: proveedor.telefono || "",
                correo: proveedor.correo || "",
                direccion: proveedor.direccion || "",
            });
        } else {
            setFormData(defaultValues);
        }
    }, [proveedor]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handlePhoneKeyDown = (e) => {
        const allowed = ["Backspace", "Delete", "Tab", "Escape", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"];
        if (allowed.includes(e.key)) return;
        if (!/^\d$/.test(e.key)) {
            e.preventDefault();
        }
    };

    const handlePhoneChange = (e) => {
        const value = e.target.value.replace(/\D/g, "").slice(0, 8);
        setFormData((prev) => ({ ...prev, telefono: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!formData.nombre.trim() || !formData.contacto.trim() || !formData.direccion.trim() || !formData.telefono.trim() || !formData.correo.trim()) {
            toast.error("Debe rellenar todos los campos");
            return;
        }

        if (formData.telefono.length !== 8) {
            toast.error("El teléfono debe tener exactamente 8 dígitos");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.correo)) {
            toast.error("Correo inválido");
            return;
        }

        onSubmit(formData);
    };

    return (
        <form className="space-y-4 rounded-xl bg-white p-4 shadow-sm" onSubmit={handleSubmit}>

            <div className="grid gap-4 md:grid-cols-2">
                <div>
                    <Label>Nombre</Label>
                    <Input name="nombre" value={formData.nombre} onChange={handleChange} required />
                </div>

                <div>
                    <Label>Contacto</Label>
                    <Input name="contacto" value={formData.contacto} onChange={handleChange} required />
                </div>

                <div>
                    <Label>Teléfono</Label>
                    <Input
                        name="telefono"
                        value={formData.telefono}
                        onChange={handlePhoneChange}
                        onKeyDown={handlePhoneKeyDown}
                        placeholder="00000000"
                        maxLength={8}
                        required
                    />
                </div>

                <div>
                    <Label>Correo</Label>
                    <Input name="correo" type="email" value={formData.correo} onChange={handleChange} required />
                </div>

                <div>
                    <Label>Dirección</Label>
                    <Input name="direccion" value={formData.direccion} onChange={handleChange} required />
                </div>
            </div>

            <div className="flex gap-2">
                <Button type="submit">
                    Guardar proveedor
                </Button>

                <Button type="button" variant="outline" onClick={onCancel}>
                    Cancelar
                </Button>
            </div>
        </form>
    );
}