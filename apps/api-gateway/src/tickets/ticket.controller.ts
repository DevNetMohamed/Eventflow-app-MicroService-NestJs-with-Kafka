import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TicketService } from './ticket.service';
import { CheckInTicketDto, PurcheseTicketDto } from '@app/common';

@Controller('tickets')
@UseGuards(AuthGuard('jwt'))
export class TicketController {
  constructor(private readonly ticketService: TicketService) {}

  @Post()
  purchase(
    @Body() purchaseDto: PurcheseTicketDto,
    @Request() req: { user: { userId: string } },
  ) {
    return this.ticketService.purchase(purchaseDto, req.user.userId);
  }

  @Get('my-ticket')
  findMyTicket(@Request() req: { user: { userId: string } }) {
    return this.ticketService.findMyTicket(req.user.userId);
  }

  @Get('id')
  findOne(
    @Param('id', ParseUUIDPipe) id: string,
    @Request() req: { user: { userId: string } },
  ) {
    return this.ticketService.findOne(id, req.user.userId);
  }

  @Post(':id/cancel')
  cancel(
    @Param('id', ParseUUIDPipe) id: string,
    @Request() req: { user: { userId: string } },
  ) {
    return this.ticketService.cancel(id, req.user.userId);
  }

  @Post('check-in')
  checkIn(
    @Body() checkInDto: CheckInTicketDto,
    @Request() req: { user: { userId: string } },
  ) {
    return this.ticketService.chackIn(checkInDto, req.user.userId);
  }

  @Get('event/:eventId')
  findEventTicket(
    @Param('eventId', ParseUUIDPipe) eventId: string,
    @Request() req: { user: { userId: string } },
  ) {
    return this.ticketService.findEventTicket(eventId, req.user.userId);
  }
}
