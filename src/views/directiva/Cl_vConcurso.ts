import { I_vConcurso } from "../../interfaces/directiva/I_vConcurso.js";

export default class Cl_vConcurso implements I_vConcurso{
    btMostrarAspirantes: HTMLButtonElement;
    tbAspirantes: HTMLTableElement;
    constructor(){
        this.btMostrarAspirantes = document.getElementById("concurso_btMostrarAspirantes") as HTMLButtonElement;
        this.tbAspirantes = document.getElementById("concurso_tbAspirantes") as HTMLTableElement;
    }
    onBtMostrarAspirantes(callback: () => void): void {
        this.btMostrarAspirantes.onclick = callback;
    }
    deshabilitarBoton(): void{
        this.btMostrarAspirantes.disabled = true;
    }
    habilitarBoton(): void{
        this.btMostrarAspirantes.disabled = false;
    }
}