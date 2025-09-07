// app.service.ts (gateway service)
import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { Observable, firstValueFrom } from 'rxjs';
import { timeout } from 'rxjs/operators';

@Injectable()
export class AppService {
  constructor(@Inject('GAMES_SERVICE') private readonly client: ClientProxy) {}

  // Método para buscar detalhes de um jogo (request-response)
  async findGameDetails(id: string): Promise<any> {
    const pattern = { cmd: 'get_game_details' };
    const payload = id;

    console.log(`AppService sending request for game details: ${id}`);

    try {
      const gameDetails: Observable<any> = this.client.send(pattern, payload);
      const response = await firstValueFrom(gameDetails.pipe(timeout(5000)));
      console.log('AppService received game details:', response);
      return response;
    } catch (error) {
      console.error('AppService error fetching game details:', error);
      if (error.message.includes('timeout')) {
        throw new Error('The game service timed out. Please try again later.');
      }
      console.log('AAAA: ', error);
      throw new Error('Could not retrieve game details.');
    }
  }

  // Método para notificar a criação de um jogo (event)
  notifyGameCreated(gameData: { id: string; name: string }): void {
    const eventPattern = 'game_created';
    console.log('AppService emitting game_created event:', gameData);
    this.client.emit(eventPattern, gameData);
  }

  // Método para notificar a exclusão de um jogo (event)
  notifyGameDeleted(gameId: string): void {
    const eventPattern = 'game_deleted';
    console.log(`AppService emitting game_deleted event for ID: ${gameId}`);
    this.client.emit(eventPattern, gameId);
  }
}
