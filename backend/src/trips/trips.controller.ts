import { Controller, Get, Query, Param, NotFoundException } from '@nestjs/common';
import { TripsService } from './trips.service';
import { SearchTripsDto } from './dto/search-trips.dto';

@Controller('trips')
export class TripsController {
  constructor(private tripsService: TripsService) {}

  @Get()
  async searchTrips(@Query() query: SearchTripsDto) {
    return this.tripsService.searchTrips(query);
  }

  @Get(':id')
  async getTripById(@Param('id') id: string) {
    const trip = await this.tripsService.getTripById(id);
    
    if (!trip) {
      throw new NotFoundException('Trip not found');
    }
    
    return trip;
  }
}
