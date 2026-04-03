/**
 * coolcarrot.best API 客户端
 */
import axios, { AxiosInstance, AxiosResponse } from 'axios';
import {
  AnnouncementResponse,
  UserInfoResponse,
  NotificationsResponse,
  CsrfTokenResponse,
  LoginResponse,
  ForumCategory,
  ForumTopic,
  GameInfo,
  ProgramInfo
} from './types';

export class CoolCarrotAPI {
  private client: AxiosInstance;
  private baseURL: string = 'https://coolcarrot.best';
  private cookieJar: string = '';

  constructor() {
    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: 30000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36',
        'Accept': 'application/json, text/html, */*',
        'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
        'Accept-Encoding': 'gzip, deflate, br',
        'DNT': '1',
        'Connection': 'keep-alive',
        'Upgrade-Insecure-Requests': '1'
      },
      maxRedirects: 5,
      validateStatus: () => true
    });

    // 拦截器处理 cookie
    this.client.interceptors.response.use((response) => {
      const setCookie = response.headers['set-cookie'];
      if (setCookie) {
        this.cookieJar = setCookie.join('; ');
      }
      return response;
    });
  }

  /**
   * 获取公告
   */
  async getAnnouncement(): Promise<AnnouncementResponse> {
    const response = await this.client.get('/announcements/announcement_api.php?action=get');
    return response.data;
  }

  /**
   * 获取 CSRF Token
   */
  async getCsrfToken(): Promise<string | null> {
    const response = await this.client.get('/login/get_csrf_token.php');
    const data: CsrfTokenResponse = response.data;
    return data.success ? data.csrf_token : null;
  }

  /**
   * 登录
   */
  async login(account: string, password: string, captcha?: string): Promise<LoginResponse> {
    const csrfToken = await this.getCsrfToken();
    if (!csrfToken) {
      return { success: false, message: '无法获取 CSRF Token' };
    }

    const params = new URLSearchParams();
    params.append('account', account);
    params.append('password', password);
    params.append('csrf_token', csrfToken);
    if (captcha) {
      params.append('captcha', captcha);
    }

    const response = await this.client.post('/login/login_process.php', params, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'X-Requested-With': 'XMLHttpRequest',
        'Cookie': this.cookieJar
      }
    });

    return response.data;
  }

  /**
   * 获取用户信息
   */
  async getUserInfo(): Promise<UserInfoResponse> {
    const response = await this.client.get('/api/get_user_info.php', {
      headers: {
        'Cookie': this.cookieJar
      }
    });
    return response.data;
  }

  /**
   * 获取通知列表
   */
  async getNotifications(limit: number = 10, offset: number = 0): Promise<NotificationsResponse> {
    const response = await this.client.get(
      `/api/notifications.php?action=get_notifications&limit=${limit}&offset=${offset}`,
      {
        headers: {
          'Cookie': this.cookieJar
        }
      }
    );
    return response.data;
  }

  /**
   * 获取未读通知数
   */
  async getUnreadCount(): Promise<NotificationsResponse> {
    const response = await this.client.get(
      '/api/notifications.php?action=get_unread_count',
      {
        headers: {
          'Cookie': this.cookieJar
        }
      }
    );
    return response.data;
  }

  /**
   * 登出
   */
  async logout(): Promise<void> {
    await this.client.get('/login/logout.php', {
      headers: {
        'Cookie': this.cookieJar
      }
    });
    this.cookieJar = '';
  }

  /**
   * 获取论坛分类列表
   */
  getForumCategories(): ForumCategory[] {
    return [
      { id: 1, name: '编程', description: '编程相关讨论' },
      { id: 2, name: 'AI', description: '人工智能' },
      { id: 3, name: '游戏', description: '游戏讨论' },
      { id: 4, name: 'DJI/无人机', description: '大疆无人机' },
      { id: 5, name: '下载', description: '资源下载' },
      { id: 6, name: '其他', description: '其他话题' }
    ];
  }

  /**
   * 获取编程语言列表
   */
  getPrograms(): ProgramInfo[] {
    return [
      { id: 'cpp', name: 'C++', description: '高性能编程语言', url: '/program/cpp/cpp.html' },
      { id: 'python', name: 'Python', description: '简单而强大', url: '/program/python/python.html' },
      { id: 'javascript', name: 'JavaScript', description: 'Web 开发必备', url: '/program/javascript/javascript.html' },
      { id: 'scratch', name: 'Scratch', description: '图形化编程', url: 'https://scratch.coolcarrot.best' }
    ];
  }

  /**
   * 获取游戏列表
   */
  getGames(): GameInfo[] {
    return [
      { id: 'minecraft', name: 'Minecraft', description: '我的世界', url: '/games/minecraft/minecraft.html' },
      { id: 'delta', name: '三角洲行动', description: '射击游戏', url: '/games/Delta Force/delta_force.html' },
      { id: 'zelda', name: '王国之泪', description: '塞尔达传说', url: '/games/The Legend Of Zelda/zelda.html' },
      { id: 'online', name: '在线游戏大厅', description: '多人游戏', url: '/games/online_games/game_lobby.html' }
    ];
  }

  /**
   * 获取 DJI 产品列表
   */
  getDJIProducts() {
    return [
      { id: 'action5pro', name: 'Action 5 Pro', type: '运动相机' },
      { id: 'avata2', name: 'Avata 2', type: '穿越机' },
      { id: 'inspire3', name: 'Inspire 3', type: '专业航拍' }
    ];
  }

  /**
   * 构建完整 URL
   */
  buildUrl(path: string): string {
    return `${this.baseURL}${path}`;
  }
}

export const api = new CoolCarrotAPI();
