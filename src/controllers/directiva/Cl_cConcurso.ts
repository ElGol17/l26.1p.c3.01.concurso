import { I_vConcurso } from "../../interfaces/directiva/I_vConcurso.js";
import Cl_mAspirantes from "../../models/directiva/Cl_mAspirantes.js";
import Cl_vAspirantes from "../../views/directiva/Cl_vAspirantes.js";
import Cl_cAspirantes from "./Cl_cAspirantes.js";

export default class Cl_cConcurso {
    private vista: I_vConcurso;
    constructor({vista}: {vista: I_vConcurso}){
        this.vista = vista;
        this.vista.onBtMostrarAspirantes(() => this.onBtMostrarAspirantes());
    }
    onBtMostrarAspirantes(): void {
        this.vista.deshabilitarBoton();
        const vAspirantes = new Cl_vAspirantes();
        const mAspirantes = new Cl_mAspirantes();
        new Cl_cAspirantes({
            modelo: mAspirantes,
            vista: vAspirantes,
            volverCallback: () => {
                this.vista.habilitarBoton();
            },
        });
    }
}