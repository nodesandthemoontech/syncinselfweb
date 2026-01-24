import { api } from "@/lib/api";

const CREATE_SUBSCRIBER = "/api/v1/subscriber/createSubscriber";

export interface CreateSubscriberBody {
  email: string;
}

export interface CreateSubscriberResponse {
  message?: string;
  data?: unknown;
}

export async function createSubscriber(
  body: CreateSubscriberBody
): Promise<CreateSubscriberResponse> {
  const { data } = await api.post<CreateSubscriberResponse>(
    CREATE_SUBSCRIBER,
    body
  );
  return data;
}
