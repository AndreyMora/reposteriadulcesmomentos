import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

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

    const handleSubmit = (event) => {
        event.preventDefault();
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
            <Input name="telefono" value={formData.telefono} onChange={handleChange} />
            </div>

            <div>
            <Label>Correo</Label>
            <Input name="correo" value={formData.correo} onChange={handleChange} />
            </div>

            <div>
            <Label>Dirección</Label>
            <Input name="direccion" value={formData.direccion} onChange={handleChange} />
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