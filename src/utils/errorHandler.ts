/**
 * Error Handler Utility
 * Gerencia tratamento de erros da aplicação
 */

export class AppError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500,
    public isOperational: boolean = true
  ) {
    super(message);
    this.name = 'AppError';
    Error.captureStackTrace(this, this.constructor);
  }
}

export const handleError = (error: unknown): { message: string; statusCode: number } => {
  if (error instanceof AppError) {
    return {
      message: error.message,
      statusCode: error.statusCode,
    };
  }

  if (error instanceof Error) {
    return {
      message: error.message,
      statusCode: 500,
    };
  }

  return {
    message: 'Ocorreu um erro desconhecido',
    statusCode: 500,
  };
};

export const logError = (error: unknown): void => {
  if (process.env.NODE_ENV === 'development') {
    console.error('Error:', error);
  }
};

export const isApiError = (error: unknown): boolean => {
  return error instanceof AppError || error instanceof Error;
};
