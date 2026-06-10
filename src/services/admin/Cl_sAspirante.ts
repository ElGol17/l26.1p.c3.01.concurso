import Cl_sMockApi from "./Cl_sMockApi.js";
import Cl_mAspirante from "../../models/admin/Cl_mAspirante.js";

export default class Cl_sAspirante extends Cl_sMockApi{
    static async guardarAspirante(nuevoAspirante: Cl_mAspirante): Promise<{ ok: boolean; mensaje: string }>{
        return await this.post(nuevoAspirante);
    }
    static async existeAspirante(cedula: number): Promise<{ ok: boolean; existe: boolean }>{
        let resultado = await this.existeCedula({ tabla: "aspirantes", cedula });
        return resultado;
    }
}