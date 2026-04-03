/**
 * 调试和诊断工具
 */
import axios, { AxiosResponse } from 'axios';
import * as https from 'https';

export interface DebugResult {
  endpoint: string;
  status: number;
  success: boolean;
  responseTime: number;
  error?: string;
  data?: any;
  headers?: any;
}

export interface BugReport {
  feature: string;
  status: 'ok' | 'warning' | 'error';
  message: string;
  details?: string;
  suggestion?: string;
}

export class Debugger {
  private baseURL: string = 'https://coolcarrot.best';
  private results: DebugResult[] = [];

  /**
   * 测试单个端点
   */
  async testEndpoint(
    path: string,
    method: 'GET' | 'POST' = 'GET',
    data?: any,
    headers?: any
  ): Promise<DebugResult> {
    const url = `${this.baseURL}${path}`;
    const startTime = Date.now();
    
    try {
      const config: any = {
        method,
        url,
        timeout: 10000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          'Accept': 'application/json, text/html, */*',
          ...headers
        },
        validateStatus: () => true
      };

      if (data) {
        config.data = data;
      }

      const response: AxiosResponse = await axios(config);
      const responseTime = Date.now() - startTime;

      const result: DebugResult = {
        endpoint: path,
        status: response.status,
        success: response.status >= 200 && response.status < 400,
        responseTime,
        headers: response.headers,
        data: this.truncateData(response.data)
      };

      this.results.push(result);
      return result;
    } catch (error: any) {
      const responseTime = Date.now() - startTime;
      const result: DebugResult = {
        endpoint: path,
        status: error.response?.status || 0,
        success: false,
        responseTime,
        error: error.message
      };
      this.results.push(result);
      return result;
    }
  }

  /**
   * 测试所有公开 API
   */
  async testPublicAPIs(): Promise<DebugResult[]> {
    const endpoints = [
      { path: '/', method: 'GET' as const, name: '首页' },
      { path: '/announcements/announcement_api.php?action=get', method: 'GET' as const, name: '公告API' },
      { path: '/login/get_csrf_token.php', method: 'GET' as const, name: 'CSRF Token' },
      { path: '/login/captcha.php?action=image', method: 'GET' as const, name: '验证码' },
      { path: '/api/get_user_info.php', method: 'GET' as const, name: '用户信息' },
      { path: '/forum/forum.php', method: 'GET' as const, name: '论坛首页' },
      { path: '/forum/category.php?id=1', method: 'GET' as const, name: '论坛分类' },
      { path: '/forum/topic.php?id=1', method: 'GET' as const, name: '论坛帖子' },
      { path: '/forum/search.php?q=test', method: 'GET' as const, name: '论坛搜索' },
      { path: '/games/game.html', method: 'GET' as const, name: '游戏中心' },
      { path: '/download/download.html', method: 'GET' as const, name: '下载中心' },
      { path: '/ai/ai.html', method: 'GET' as const, name: 'AI页面' },
      { path: '/hamster/hamster.html', method: 'GET' as const, name: '仓鼠页面' },
      { path: '/dji/dji.html', method: 'GET' as const, name: 'DJI页面' }
    ];

    const results: DebugResult[] = [];
    for (const endpoint of endpoints) {
      const result = await this.testEndpoint(endpoint.path, endpoint.method);
      results.push({ ...result, name: endpoint.name } as DebugResult);
    }
    return results;
  }

  /**
   * 检查特定功能的 bug
   */
  async checkFeatureBugs(feature: string): Promise<BugReport[]> {
    const reports: BugReport[] = [];

    switch (feature) {
      case 'announcement':
        reports.push(...await this.checkAnnouncement());
        break;
      case 'auth':
        reports.push(...await this.checkAuth());
        break;
      case 'forum':
        reports.push(...await this.checkForum());
        break;
      case 'user':
        reports.push(...await this.checkUser());
        break;
      case 'notification':
        reports.push(...await this.checkNotification());
        break;
      case 'all':
        reports.push(...await this.checkAnnouncement());
        reports.push(...await this.checkAuth());
        reports.push(...await this.checkForum());
        reports.push(...await this.checkUser());
        reports.push(...await this.checkNotification());
        break;
      default:
        reports.push({
          feature: 'unknown',
          status: 'error',
          message: `未知功能: ${feature}`,
          suggestion: '可用功能: announcement, auth, forum, user, notification, all'
        });
    }

    return reports;
  }

  /**
   * 检查公告功能
   */
  private async checkAnnouncement(): Promise<BugReport[]> {
    const reports: BugReport[] = [];
    
    // 测试公告 API
    const result = await this.testEndpoint('/announcements/announcement_api.php?action=get');
    
    if (!result.success) {
      reports.push({
        feature: 'announcement',
        status: 'error',
        message: '公告 API 无法访问',
        details: `HTTP ${result.status}: ${result.error || 'Unknown'}`,
        suggestion: '检查服务器状态和 API 端点配置'
      });
    } else {
      try {
        const data = typeof result.data === 'string' ? JSON.parse(result.data) : result.data;
        if (data.success && data.announcement) {
          reports.push({
            feature: 'announcement',
            status: 'ok',
            message: '公告 API 正常工作',
            details: `标题: ${data.announcement.title?.substring(0, 30)}...`
          });
        } else {
          reports.push({
            feature: 'announcement',
            status: 'warning',
            message: '公告 API 返回异常数据',
            details: JSON.stringify(data).substring(0, 100),
            suggestion: '检查 API 响应格式'
          });
        }
      } catch (e) {
        reports.push({
          feature: 'announcement',
          status: 'error',
          message: '公告 API 返回非 JSON 数据',
          details: String(result.data).substring(0, 100),
          suggestion: '检查 API 是否返回 HTML 错误页面'
        });
      }
    }

    return reports;
  }

  /**
   * 检查认证功能
   */
  private async checkAuth(): Promise<BugReport[]> {
    const reports: BugReport[] = [];
    
    // 测试 CSRF Token
    const csrfResult = await this.testEndpoint('/login/get_csrf_token.php');
    if (!csrfResult.success) {
      reports.push({
        feature: 'auth',
        status: 'error',
        message: 'CSRF Token API 无法访问',
        suggestion: '检查登录模块是否正常工作'
      });
    } else {
      try {
        const data = typeof csrfResult.data === 'string' ? JSON.parse(csrfResult.data) : csrfResult.data;
        if (data.success && data.csrf_token) {
          reports.push({
            feature: 'auth',
            status: 'ok',
            message: 'CSRF Token API 正常工作'
          });
        } else {
          reports.push({
            feature: 'auth',
            status: 'warning',
            message: 'CSRF Token API 返回异常',
            suggestion: '检查 PHP Session 配置'
          });
        }
      } catch (e) {
        reports.push({
          feature: 'auth',
          status: 'error',
          message: 'CSRF Token API 返回非 JSON',
          suggestion: '检查 API 端点配置'
        });
      }
    }

    // 测试验证码
    const captchaResult = await this.testEndpoint('/login/captcha.php?action=image');
    if (!captchaResult.success || captchaResult.status !== 200) {
      reports.push({
        feature: 'auth',
        status: 'warning',
        message: '验证码 API 可能有问题',
        suggestion: '检查验证码生成库 (GD库) 是否安装'
      });
    } else {
      reports.push({
        feature: 'auth',
        status: 'ok',
        message: '验证码 API 正常工作'
      });
    }

    return reports;
  }

  /**
   * 检查论坛功能
   */
  private async checkForum(): Promise<BugReport[]> {
    const reports: BugReport[] = [];
    
    // 测试论坛首页
    const forumResult = await this.testEndpoint('/forum/forum.php');
    if (!forumResult.success) {
      reports.push({
        feature: 'forum',
        status: 'error',
        message: '论坛首页无法访问',
        suggestion: '检查论坛模块是否安装'
      });
    } else {
      reports.push({
        feature: 'forum',
        status: 'ok',
        message: '论坛首页可访问'
      });
    }

    // 测试分类
    const categoryResult = await this.testEndpoint('/forum/category.php?id=1');
    if (!categoryResult.success) {
      reports.push({
        feature: 'forum',
        status: 'warning',
        message: '论坛分类页面可能有问题',
        suggestion: '检查数据库连接和分类数据'
      });
    } else {
      reports.push({
        feature: 'forum',
        status: 'ok',
        message: '论坛分类页面可访问'
      });
    }

    // 测试帖子
    const topicResult = await this.testEndpoint('/forum/topic.php?id=1');
    if (!topicResult.success) {
      reports.push({
        feature: 'forum',
        status: 'warning',
        message: '论坛帖子页面可能有问题',
        suggestion: '检查帖子数据是否存在'
      });
    } else {
      reports.push({
        feature: 'forum',
        status: 'ok',
        message: '论坛帖子页面可访问'
      });
    }

    return reports;
  }

  /**
   * 检查用户功能
   */
  private async checkUser(): Promise<BugReport[]> {
    const reports: BugReport[] = [];
    
    // 测试用户信息 API (未登录状态)
    const userResult = await this.testEndpoint('/api/get_user_info.php');
    if (!userResult.success) {
      reports.push({
        feature: 'user',
        status: 'error',
        message: '用户 API 无法访问',
        suggestion: '检查 API 端点配置'
      });
    } else {
      try {
        const data = typeof userResult.data === 'string' ? JSON.parse(userResult.data) : userResult.data;
        if (data.success === false && data.message === '未登录') {
          reports.push({
            feature: 'user',
            status: 'ok',
            message: '用户 API 正常工作 (返回未登录状态)'
          });
        } else if (data.success) {
          reports.push({
            feature: 'user',
            status: 'ok',
            message: '用户 API 正常工作 (已登录)'
          });
        }
      } catch (e) {
        reports.push({
          feature: 'user',
          status: 'warning',
          message: '用户 API 返回非标准格式',
          suggestion: '检查 API 响应格式'
        });
      }
    }

    return reports;
  }

  /**
   * 检查通知功能
   */
  private async checkNotification(): Promise<BugReport[]> {
    const reports: BugReport[] = [];
    
    // 测试通知 API
    const notifResult = await this.testEndpoint('/api/notifications.php?action=get_unread_count');
    if (!notifResult.success) {
      reports.push({
        feature: 'notification',
        status: 'warning',
        message: '通知 API 无法访问或需要登录',
        suggestion: '检查 API 端点和认证配置'
      });
    } else {
      try {
        const data = typeof notifResult.data === 'string' ? JSON.parse(notifResult.data) : notifResult.data;
        if (data.success === false && data.message?.includes('登录')) {
          reports.push({
            feature: 'notification',
            status: 'ok',
            message: '通知 API 正常工作 (需要登录)'
          });
        } else if (data.success) {
          reports.push({
            feature: 'notification',
            status: 'ok',
            message: `通知 API 正常工作 (未读: ${data.count || 0})`
          });
        }
      } catch (e) {
        reports.push({
          feature: 'notification',
          status: 'warning',
          message: '通知 API 返回非标准格式'
        });
      }
    }

    return reports;
  }

  /**
   * 截断数据用于显示
   */
  private truncateData(data: any, maxLength: number = 500): any {
    if (typeof data === 'string' && data.length > maxLength) {
      return data.substring(0, maxLength) + '...';
    }
    return data;
  }

  /**
   * 获取所有测试结果
   */
  getResults(): DebugResult[] {
    return this.results;
  }

  /**
   * 清除结果
   */
  clearResults(): void {
    this.results = [];
  }
}

export const debugTool = new Debugger();
