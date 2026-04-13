import { Test, TestingModule } from '@nestjs/testing';
import { FilmeController } from './filme.controller';
import { describe } from 'node:test';
import { beforeEach, it, expect } from '@jest/globals';

describe('FilmeController', () => {
  let controller: FilmeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FilmeController],
    }).compile();

    controller = module.get<FilmeController>(FilmeController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});