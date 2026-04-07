import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1775459683526 implements MigrationInterface {
    name = 'Init1775459683526'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "cart_entity" DROP COLUMN "totalPrice"`);
        await queryRunner.query(`ALTER TABLE "cart_entity" ADD "totalPrice" numeric NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "cart_entity" DROP COLUMN "totalPrice"`);
        await queryRunner.query(`ALTER TABLE "cart_entity" ADD "totalPrice" integer NOT NULL DEFAULT '0'`);
    }

}
