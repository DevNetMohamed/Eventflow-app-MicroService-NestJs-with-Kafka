import {
  Body,
  Controller,
  Get,
  Headers,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
} from '@nestjs/common';
import { TicketsServiceService } from './tickets-service.service';
import { CheckInTicketDto, PurcheseTicketDto } from '@app/common';

@Controller()
export class TicketsServiceController {
  constructor(private readonly ticketsServiceService: TicketsServiceService) {}

  @Post('purchaes')
  purchase(
    @Body() purchaseDto: PurcheseTicketDto,
    @Headers('x-user-id') userId: string,
  ) {
    return this.ticketsServiceService.purchase(purchaseDto, userId);
  }

  @Get('my-tickets')
  findMyTickets(@Headers('x-user-id') userId: string) {
    return this.ticketsServiceService.findMyTicket(userId);
  }

  @Get(':id')
  findOne(
    @Param('id', ParseUUIDPipe) id: string,
    @Headers('x-user-id') userId: string,
  ) {
    return this.ticketsServiceService.findOne(id, userId);
  }

  @Post(':id/cancel')
  cancel(
    @Param('id', ParseUUIDPipe) id: string,
    @Headers('x-user-id') userId: string,
  ) {
    return this.ticketsServiceService.cancel(id, userId);
  }

  @Post('check-in')
  checkIn(
    @Body() CheckInDto: CheckInTicketDto,
    @Headers('x-user-id') orgnaizerId: string,
  ) {
    return this.ticketsServiceService.checkIn(
      CheckInDto.ticketCode,
      orgnaizerId,
    );
  }

  @Get('event/:eventId')
  findEventTicket(
    @Param('eventId', ParseUUIDPipe) eventId: string,
    @Headers('x-user-id') organizerId: string,
  ) {
    return this.ticketsServiceService.FindEventTicked(eventId, organizerId);
  }
}
