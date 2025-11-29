import { Column, Entity, PrimaryColumn } from "typeorm";

@Entity({name: "product"})
export class Product {
    @PrimaryColumn()
    id: number

    @Column()
    title:string
}
