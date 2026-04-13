import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Filme } from './filme'; 
import { FilmeDto } from './filme.dto';

@Injectable()
export class FilmeService {
  constructor(
    @InjectModel(Filme) 
    private filmeModel: typeof Filme
  ) {}

  create(filmeDto: FilmeDto) {
    return this.filmeModel.create({ ...filmeDto } as Filme);
  }

  findAll() {
    return this.filmeModel.findAll();
  }

  findByName(nome: string) {
    return this.filmeModel.findOne({ where: { nome } });
  }

  update(filmeDto: FilmeDto) {
    return this.filmeModel.update(
      { ...filmeDto }, 
      { where: { filme: filmeDto.filme } }
    );
  }

  delete(id: number) {
    return this.filmeModel.destroy({ where: { filme: id } });
  }
}