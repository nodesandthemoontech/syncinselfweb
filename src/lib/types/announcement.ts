export interface Announcement {
  id: string;
  title: string;
  subTitle: string; // HTML string, e.g. with <a> link
  startDate: number; // Unix timestamp in seconds
  endDate: number;   // Unix timestamp in seconds
  showOnWeb: boolean;
}

export interface GetAnnouncementResponse {
  message: string;
  data: Announcement[];
}
