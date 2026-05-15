import { IsNotEmpty, IsString } from "class-validator";


export class CheckInTicketDto {
    @IsString({message: 'Ticket Code must be a string'})
    @IsNotEmpty({message: 'Ticket Code is required'})
    ticketCode: string;
}