import {I_vConcurso} from "../../interfaces/admin/I_vConcurso.js";
import Cl_cAspirante from "./Cl_cAspirante.js";
import Cl_mConcurso from "../../models/admin/Cl_mConcurso.js";

export default class Cl_cConcurso{
    private mConcurso: Cl_mConcurso;
    private vConcurso: I_vConcurso;
    private cAspirante: Cl_cAspirante;
    constructor(vistaConcurso: I_vConcurso, cAspirante: Cl_cAspirante){
        this.mConcurso = new Cl_mConcurso([]);
        this.vConcurso = vistaConcurso;
        this.cAspirante = cAspirante;
        this.vConcurso.onNuevoAspirante(() => this.procesarNuevoAspirante());
    }
    procesarNuevoAspirante(): void{
        this.cAspirante.solicitarAspirante(aspirante =>{
            if(aspirante !== null){
                this.mConcurso.agregarAspirante(aspirante);
                this.vConcurso.mostrarAspirantes({aspirantes: this.mConcurso.aspirantes});
            }
        })
    }
}