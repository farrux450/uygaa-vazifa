import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductModule } from './product/product.module';
import { ConfigModule } from '@nestjs/config';


@Module({
  imports: [
    ConfigModule.forRoot({envFilePath: ".env", isGlobal: true}),
    TypeOrmModule.forRoot({
    type: "postgres",
    username: "postgres",
    port: 5432,
    host: "localhost",
    password: String(process.env.POSTGRES_PASSWORD as string),
    database: String(process.env.POSTGRES_DB as string),
    synchronize: true,
    autoLoadEntities: true,
  }), ProductModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
