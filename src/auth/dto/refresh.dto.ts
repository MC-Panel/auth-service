import { IsString, IsUUID } from 'class-validator';

export class RefreshDto {
  /**
   * ID de la sesión (NO el token en claro)
   * El refresh token real va hasheado en DB
   */
  @IsUUID()
  sessionId: string;

  @IsString()
  refreshToken: string;
}
