import { NextRequest, NextResponse } from 'next/server';

export abstract class BaseApiHandler {
  protected request: NextRequest;
  protected requestId: string;

  constructor(request: NextRequest) {
    this.request = request;
    this.requestId = crypto.randomUUID();
  }

  abstract handle(): Promise<NextResponse>;

  protected createSuccessResponse<T>(data: T, message = 'OK', status = 200): NextResponse {
    return NextResponse.json({ success: true, message, data, timestamp: new Date().toISOString() }, { status });
  }
}

export function createApiHandler<T extends BaseApiHandler>(Handler: new (req: NextRequest) => T) {
  return async (request: NextRequest): Promise<NextResponse> => {
    const handler = new Handler(request);
    return handler.handle();
  };
}

