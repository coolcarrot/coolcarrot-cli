/**
 * coolcarrot.best API 类型定义
 */

export interface Announcement {
  title: string;
  content: string;
  updated_at: string;
  updated_by: string;
}

export interface AnnouncementResponse {
  success: boolean;
  announcement?: Announcement;
  error?: string;
}

export interface UserInfo {
  id?: number;
  username?: string;
  email?: string;
  avatar?: string;
  is_logged_in: boolean;
}

export interface UserInfoResponse {
  success: boolean;
  user: UserInfo | null;
  message?: string;
}

export interface Notification {
  id: number;
  type: 'chat' | 'system' | 'forum';
  title: string;
  content: string;
  is_read: boolean;
  time_ago?: string;
  created_at?: string;
}

export interface NotificationsResponse {
  success: boolean;
  data?: Notification[];
  count?: number;
  message?: string;
}

export interface CsrfTokenResponse {
  success: boolean;
  csrf_token: string;
}

export interface LoginResponse {
  success: boolean;
  message?: string;
  user?: UserInfo;
}

export interface ForumCategory {
  id: number;
  name: string;
  description?: string;
  topic_count?: number;
}

export interface ForumTopic {
  id: number;
  title: string;
  author?: string;
  reply_count?: number;
  created_at?: string;
}

export interface GameInfo {
  id: string;
  name: string;
  description?: string;
  url: string;
}

export interface ProgramInfo {
  id: string;
  name: string;
  description?: string;
  url: string;
}
