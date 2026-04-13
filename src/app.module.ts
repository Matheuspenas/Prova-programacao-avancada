import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { SequelizeConfigurationService } from './sequelize.configuration/sequelize.configuration.service';
import { SequelizeModule } from '@nestjs/sequelize';

// Imports do Filme
import { FilmeService } from './filme/filme.service';
import { FilmeController } from './filme/filme.controller';
import { Filme } from './filme/filme'; 

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      useClass: SequelizeConfigurationService,
    }),
    // Mantendo apenas o Filme
    SequelizeModule.forFeature([Filme]),
  ],
  controllers: [
    AppController, 
    FilmeController
  ],
  providers: [
    AppService, 
    FilmeService
  ],
})
export class AppModule {}