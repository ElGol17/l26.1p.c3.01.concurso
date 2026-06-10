import { I_vAspirante } from "../../interfaces/admin/I_vAspirante.js";

export default class Cl_vAspirante implements I_vAspirante{
    private vista: HTMLElement;
    private inNombre: HTMLInputElement;
    private inApellido: HTMLInputElement;
    private inCedula: HTMLInputElement;
    private inFormatoCO5: NodeListOf<HTMLInputElement>;
    private inFormatoCO51: NodeListOf<HTMLInputElement>;
    private inFormatoCO52: NodeListOf<HTMLInputElement>;
    private inFormatoCO53: NodeListOf<HTMLInputElement>;
    private inNotaExamenEscritoCO8: HTMLInputElement;
    private inNotaExamenPracticoCO8: HTMLInputElement;
    private inJuradoAFormatoCO10: NodeListOf<HTMLInputElement>;
    private inJuradoBFormatoCO10: NodeListOf<HTMLInputElement>;
    private inJuradoCFormatoCO10: NodeListOf<HTMLInputElement>;
    private btAceptar: HTMLButtonElement;
    private btCancelar: HTMLButtonElement;
    constructor(){
        this.vista = document.getElementById("aspirante") as HTMLElement;

        this.inNombre = document.getElementById("aspirante_inNombre") as HTMLInputElement;
        this.inApellido = document.getElementById("aspirante_inApellido") as HTMLInputElement;
        this.inCedula = document.getElementById("aspirante_inCedula") as HTMLInputElement;
        this.inNotaExamenEscritoCO8 = document.getElementById("aspirante_inNotaExamenEscritoCO8") as HTMLInputElement;
        this.inNotaExamenPracticoCO8 = document.getElementById("aspirante_inNotaExamenPracticoCO8") as HTMLInputElement;

        this.btAceptar = document.getElementById("aspirante_btAceptar") as HTMLButtonElement;
        this.btCancelar = document.getElementById("aspirante_btCancelar") as HTMLButtonElement;

        this.inFormatoCO5 = document.querySelectorAll(".aspirante_inFormatoCO5") as NodeListOf<HTMLInputElement>;
        this.inFormatoCO51 = document.querySelectorAll(".aspirante_inFormatoCO51") as NodeListOf<HTMLInputElement>;
        this.inFormatoCO52 = document.querySelectorAll(".aspirante_inFormatoCO52") as NodeListOf<HTMLInputElement>;
        this.inFormatoCO53 = document.querySelectorAll(".aspirante_inFormatoCO53") as NodeListOf<HTMLInputElement>;
        this.inJuradoAFormatoCO10 = document.querySelectorAll(".aspirante_inJuradoAFormatoCO10") as NodeListOf<HTMLInputElement>;
        this.inJuradoBFormatoCO10 = document.querySelectorAll(".aspirante_inJuradoBFormatoCO10") as NodeListOf<HTMLInputElement>;
        this.inJuradoCFormatoCO10 = document.querySelectorAll(".aspirante_inJuradoCFormatoCO10") as NodeListOf<HTMLInputElement>;
    }
    extraerValoresArreglo(nodo: NodeListOf<HTMLInputElement>): number[]{
        return Array.from(nodo).map(input => (+input.value || 0));
    }
    get nombre(): string{
        return this.inNombre.value;
    }
    get apellido(): string{
        return this.inApellido.value;
    }
    get cedula(): number{
        return +this.inCedula.value;
    }
    get notaExamenEscritoCO8(): number{
        return +this.inNotaExamenEscritoCO8.value;
    }
    get notaExamenPracticoCO8(): number{
        return +this.inNotaExamenPracticoCO8.value;
    }
    get ptsFormatoCO5(): number[]{
        return this.extraerValoresArreglo(this.inFormatoCO5);
    }
    get ptsFormatoCO51(): number[]{
        return this.extraerValoresArreglo(this.inFormatoCO51);
    }
    get ptsFormatoCO52(): number[]{
        return this.extraerValoresArreglo(this.inFormatoCO52);
    }
    get ptsFormatoCO53(): number[]{
        return this.extraerValoresArreglo(this.inFormatoCO53);
    }
    get ptsJuradoAFormatoCO10(): number[]{
        return this.extraerValoresArreglo(this.inJuradoAFormatoCO10);
    }
    get ptsJuradoBFormatoCO10(): number[]{
        return this.extraerValoresArreglo(this.inJuradoBFormatoCO10);
    }
    get ptsJuradoCFormatoCO10(): number[]{
        return this.extraerValoresArreglo(this.inJuradoCFormatoCO10);
    }
    onAceptar(callback: () => void): void { 
        this.btAceptar.onclick = callback; 
    }
    onCancelar(callback: () => void): void {
        this.btCancelar.onclick = callback;
    }
    mostrar(): void{
        this.inNombre.value = "";
        this.inApellido.value = "";
        this.inCedula.value = "0";
        this.inNotaExamenEscritoCO8.value = "0";
        this.inNotaExamenPracticoCO8.value = "0";
        this.vista.hidden = false;
    }
    ocultar(): void{
        this.vista.hidden = true;
    }
}