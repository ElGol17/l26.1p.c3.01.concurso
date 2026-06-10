import Cl_mAspirante from "../../models/admin/Cl_mAspirante.js";

export interface I_vConcurso{
    onNuevoAspirante(callback: () => void): void;
    mostrarAspirantes({aspirantes}: {aspirantes: Cl_mAspirante[]}): void;
    mostrar(): void;
    ocultar(): void;
}