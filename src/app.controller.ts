// games.controller.ts (games service)
import { Controller } from '@nestjs/common';
import {
  MessagePattern,
  EventPattern,
  Payload,
  Ctx,
  RmqContext,
} from '@nestjs/microservices';

@Controller()
export class AppController {
  // --- Manipulador Request-Response ---
  @MessagePattern({ cmd: 'get_game_details' })
  getGameDetails(
    @Payload() gameId: string,
    @Ctx() context: RmqContext,
  ): { id: string; name: string; description: string } {
    console.log(`Received request for game details: ${gameId}`);
    // Simula a busca de detalhes de um jogo
    const game = {
      id: gameId,
      name: `Awesome Game ${gameId}`,
      description: `This is the description for Awesome Game ${gameId}.`,
    };

    // NestJS handles ACK automatically for MessagePattern
    // Manual ACK is not needed and causes PRECONDITION_FAILED error
    
    return game;
  }

  // --- Manipulador de Eventos ---
  @EventPattern('game_created')
  handleGameCreated(
    @Payload() gameData: { id: string; name: string },
    @Ctx() context: RmqContext,
  ) {
    console.log(
      `Received event: Game created - ID: ${gameData.id}, Name: ${gameData.name}`,
    );
    // Lógica para processar a criação de um novo jogo, por exemplo:
    // - Notificar outros serviços
    // - Atualizar um cache
    // - Registrar em um log de auditoria

    // Reconhecimento manual para eventos no RabbitMQ (opcional dependendo da sua configuração no `createMicroservice`)
    // Se `noAck` for `true` (padrão), o reconhecimento é automático. Se for `false`, você precisa fazer:
    // const channel = context.getChannelRef();
    // const originalMsg = context.getMessage();
    // channel.ack(originalMsg);
  }

  @EventPattern('game_deleted')
  handleGameDeleted(@Payload() gameId: string, @Ctx() context: RmqContext) {
    console.log(`Received event: Game deleted - ID: ${gameId}`);
    // Lógica para processar a exclusão de um jogo
  }
}
