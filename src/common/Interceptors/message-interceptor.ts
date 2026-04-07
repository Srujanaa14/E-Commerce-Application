import {Injectable,ExecutionContext,CallHandler,NestInterceptor} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import {map,tap,catchError} from 'rxjs/operators';

@Injectable()
export class MessageInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> {
        const http = context.switchToHttp();
        const request = http.getRequest();
        const { method, url, body } = request;
        const action = url.split('/').pop();
        const now = Date.now();
        const santizedbody = this.sanitizeBody(body)
        return next.handle().pipe(
            tap(()=>{
                console.log({
                    action: action,
                    method: method,
                    time: `${Date.now() - now}ms`,
                    message: `${action} successfully`,
                    url: url,
                    body: santizedbody,
                })
            }),
             catchError((err) => {
        return throwError(() => err); // ✅ rethrow
      }),
    );
    }

     public sanitizeBody(body: any): any {
  if (!body) return body;

  // Convert class → plain object
  const data = JSON.parse(JSON.stringify(body));

  const sensitiveFields = ['password'];

  const sanitize = (obj: any) => {
    if (Array.isArray(obj)) {
      return obj.map(sanitize);
    }

    if (obj !== null && typeof obj === 'object') {
      for (const key in obj) {
        if (sensitiveFields.includes(key)) {
          obj[key] = '***********';
        } else {
          obj[key] = sanitize(obj[key]); // 🔥 recursive
        }
      }
    }

    return obj;
  };

  return sanitize(data);
}
    }