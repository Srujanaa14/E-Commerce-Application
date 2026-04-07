import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { MessageInterceptor } from './message-interceptor';

@Injectable()
export class responseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const http = context.switchToHttp();
    const request = http.getRequest();
    const response = http.getResponse();

    const { method, url } = request;
    const action = url.split('/').pop();

    return next.handle().pipe(
      map((data) => {
        // ✅ sanitize properly
        const sanitizedData = Array.isArray(data)
          ? data.map((item) =>
              MessageInterceptor.prototype.sanitizeBody(item),
            )
          : MessageInterceptor.prototype.sanitizeBody(data);

        return {
          data: sanitizedData, 
          message: `${action} successful`, 
          success: true,
        };
      }),

      catchError((err) => {
        const message =
          err?.response?.message ||
          err?.message ||
          'Internal server error';

        response.status(err?.status || 500); // ✅ correct

        return new Observable((observer) => {
          observer.next({
            message,
            statusCode: err?.status || 500,
            success: false,
          });
          observer.complete();
        });
      }),
    );
  }
}