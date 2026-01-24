import { api } from "@/lib/api";
import type { GetAnnouncementResponse } from "@/lib/types/announcement";

const GET_ANNOUNCEMENT = "/api/v1/announcement/getAnnouncement";

export async function getAnnouncement(): Promise<GetAnnouncementResponse> {
  const { data } = await api.get<GetAnnouncementResponse>(GET_ANNOUNCEMENT);
  return data;
}
