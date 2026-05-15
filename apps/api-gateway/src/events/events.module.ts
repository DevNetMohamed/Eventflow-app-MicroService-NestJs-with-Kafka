import { Module } from "@nestjs/common";
import { EventsController } from "./events.controller";
import { EventService } from "./events.service";
import { HttpModule } from "@nestjs/axios";


@Module({
    imports: [HttpModule],
    controllers: [EventsController],
    providers: [EventService],
})


export class EventModule{}