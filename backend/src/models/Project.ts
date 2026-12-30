import mongoose, { Schema, Document, PopulatedDoc, Types, SchemaType } from "mongoose";
import { ITask } from "./Task";
import { IUser } from "./User";


/**Type para TS
 * Documente le permite heredar todas la caracteristicas de Document
 */
export interface IProject extends Document { 
   projectName: string;
   clientName: string;
   description: string;
   tasks: PopulatedDoc<ITask & Document>[];
   manager: PopulatedDoc<IUser & Document> // Se agrega quien es el usuario que genera un proyecto
   team: PopulatedDoc<IUser & Document>[] // Equipo de colaboradores
};

/**Schema para Mongoose */
const ProjectSchema: Schema = new Schema({
    projectName: {
        type: String,
        required: true,
        trim: true,
    },
    clientName: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,
        trim: true,
    },
    tasks: [
        {
            type: Types.ObjectId,
            ref: "Task"
        }
    ],
    manager: {
        type: Types.ObjectId,
        ref: "User"
    },
    team: [
        {
            type: Types.ObjectId,
            ref: "User"
        }
    ]

}, { timestamps: true });

  const Project = mongoose.model<IProject>("Project", ProjectSchema); // Se agrega modelo a la instancia de mongoose
  export default Project;