import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize, timer, Subscription } from 'rxjs';
import { LoaderService } from './loader-service';

export const loaderInterceptor: HttpInterceptorFn = (req, next) => {
  const loaderService = inject(LoaderService);

  const timer$ = timer(200).subscribe(() => loaderService.show());

  return next(req).pipe(
    finalize(() => {
      timer$.unsubscribe();
      loaderService.hide();
    }),
  );
};
