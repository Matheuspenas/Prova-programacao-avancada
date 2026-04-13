import {
  AutoIncrement,
  Column,
  DataType,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';

@Table
export class Filme extends Model<Filme> {
  @PrimaryKey
  @AutoIncrement
  @Column({ type: DataType.INTEGER })
  declare filme: number;

  @Column({ 
    type: DataType.STRING,
    allowNull: false 
  })
  nome!: string;
  @Column({ type: DataType.INTEGER })
  ano!: number;
  @Column({ type: DataType.INTEGER })
  duracao!: number;
  @Column({ type: DataType.STRING })
  foto!: string;
  @Column({ type: DataType.TEXT })
  sinopse!: string;
  @Column({ type: DataType.STRING })
  video!: string;
  @Column({ type: DataType.INTEGER })
  estiloId!: number;
}