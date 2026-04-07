import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1775459545218 implements MigrationInterface {
    name = 'Init1775459545218'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user_entity" DROP COLUMN "phoneNumber"`);
        await queryRunner.query(`ALTER TABLE "user_entity" ADD "phoneNumber" character varying NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user_entity" DROP COLUMN "phoneNumber"`);
        await queryRunner.query(`ALTER TABLE "user_entity" ADD "phoneNumber" integer NOT NULL`);
    }

}
