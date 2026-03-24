import { Global, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from 'src/modules/auth/application/services/auth.service';
import { AuthController } from 'src/modules/auth/infra/controllers/auth.controller';
import { JwtStrategy } from 'src/modules/auth/infra/strategies/jwt.strategy';
import { JwtAuthGuard } from 'src/modules/auth/infra/guards/jwt-auth.guard';
import { RolesGuard } from 'src/modules/auth/infra/guards/roles.guard';
import { DatabaseModule } from '../../shared/infra/database/database.module'; // ajuste se o nome do módulo for diferente

@Global()
@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET, // coloque no .env
      signOptions: { expiresIn: '1d' },
    }),
    DatabaseModule, // para o DrizzleService ficar disponível
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy, JwtAuthGuard, RolesGuard],
  exports: [AuthService, JwtModule, JwtAuthGuard, RolesGuard],
})
export class AuthModule {}