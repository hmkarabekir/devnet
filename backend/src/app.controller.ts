import { Body, Controller, Get, Post } from "@nestjs/common";
import { AppService } from "./app.service";

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get("scan")
  scan() {
    return this.appService.getScanResults();
  }

  @Post("execute")
  async execute(@Body() body: any) {
    return this.appService.executeArbitrage(body);
  }
}