import {
  Catch,
  ExceptionFilter,
  Inject,
  Logger,
  Optional,
} from '@nestjs/common';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  constructor(
    @Optional()
    @Inject('ENABLE_LOGGING')
    private readonly enableLogging?: boolean,
  ) {}

  catch(exception: unknown, host: any) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const status = exception instanceof Error ? 500 : 500;


    if (this.enableLogging) {
      this.logger.error(
        `Exception caught: ${
          exception instanceof Error ? exception.message : JSON.stringify(exception)
        }`,
      );
    }

    response.status(status).json({
      statusCode: status,
      timestamp: new Date().toISOString(),
      message:
        exception instanceof Error
          ? exception.message
          : 'Internal server error',
    });
  }
}
