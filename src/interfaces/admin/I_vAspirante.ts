export interface I_vAspirante {
    extraerValoresArreglo(arreglo: NodeListOf<HTMLInputElement>): number[]
    get nombre(): string;
    get apellido(): string;
    get cedula(): number;
    get ptsFormatoCO5(): number[];
    get ptsFormatoCO51(): number[];
    get ptsFormatoCO52(): number[];
    get ptsFormatoCO53(): number[];
    get notaExamenEscritoCO8(): number;
    get notaExamenPracticoCO8(): number;
    get ptsJuradoAFormatoCO10(): number[];
    get ptsJuradoBFormatoCO10(): number[];
    get ptsJuradoCFormatoCO10(): number[];
    onAceptar(callback: () => void): void
    onCancelar(callback: () => void): void
    mostrar(): void
    ocultar(): void
}