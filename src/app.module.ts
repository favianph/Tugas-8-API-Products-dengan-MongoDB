import dns from 'node:dns';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ProductsModule } from './products/products.module';

dns.setServers(['1.1.1.1']);

@Module({
  imports: [
    // Load environment variables dari .env
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Koneksi ke MongoDB Atlas
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('MONGODB_URI'),
      }),
      inject: [ConfigService],
    }),

    ProductsModule,
  ],
})
export class AppModule {}
