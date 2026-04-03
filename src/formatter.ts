/**
 * CLI 格式化工具
 */
import chalk from 'chalk';
import {
  Announcement,
  Notification,
  ForumCategory,
  GameInfo,
  ProgramInfo,
  UserInfo
} from './types';

export class Formatter {
  /**
   * 格式化公告
   */
  static announcement(data: Announcement): string {
    const lines = [
      chalk.cyan.bold('📢 网站公告'),
      chalk.yellow('━━━━━━━━━━━━━━━━━━━━━━━━'),
      chalk.white.bold(data.title),
      '',
      chalk.white(data.content),
      '',
      chalk.gray(`更新于: ${data.updated_at} | 作者: ${data.updated_by}`),
      chalk.yellow('━━━━━━━━━━━━━━━━━━━━━━━━')
    ];
    return lines.join('\n');
  }

  /**
   * 格式化用户信息
   */
  static userInfo(user: UserInfo): string {
    if (!user.is_logged_in) {
      return chalk.yellow('⚠️ 未登录');
    }
    const lines = [
      chalk.green.bold('👤 用户信息'),
      chalk.yellow('━━━━━━━━━━━━━━━━━━━━━━━━'),
      `用户名: ${chalk.white(user.username || 'N/A')}`,
      `邮箱: ${chalk.white(user.email || 'N/A')}`,
      chalk.yellow('━━━━━━━━━━━━━━━━━━━━━━━━')
    ];
    return lines.join('\n');
  }

  /**
   * 格式化通知列表
   */
  static notifications(notifications: Notification[]): string {
    if (notifications.length === 0) {
      return chalk.gray('📭 暂无通知');
    }
    const lines = [
      chalk.blue.bold('🔔 通知列表'),
      chalk.yellow('━━━━━━━━━━━━━━━━━━━━━━━━')
    ];
    notifications.forEach((n, i) => {
      const icon = n.is_read ? chalk.gray('✓') : chalk.green('●');
      const title = n.is_read ? chalk.gray(n.title) : chalk.white.bold(n.title);
      lines.push(`${icon} [${i + 1}] ${title}`);
      lines.push(`   ${chalk.gray(n.content.substring(0, 50))}${n.content.length > 50 ? '...' : ''}`);
      if (n.time_ago) {
        lines.push(`   ${chalk.gray(n.time_ago)}`);
      }
      lines.push('');
    });
    lines.push(chalk.yellow('━━━━━━━━━━━━━━━━━━━━━━━━'));
    return lines.join('\n');
  }

  /**
   * 格式化论坛分类
   */
  static forumCategories(categories: ForumCategory[]): string {
    const lines = [
      chalk.magenta.bold('💬 论坛分类'),
      chalk.yellow('━━━━━━━━━━━━━━━━━━━━━━━━')
    ];
    categories.forEach(c => {
      lines.push(`${chalk.cyan(c.id)}. ${chalk.white.bold(c.name)}`);
      if (c.description) {
        lines.push(`   ${chalk.gray(c.description)}`);
      }
    });
    lines.push(chalk.yellow('━━━━━━━━━━━━━━━━━━━━━━━━'));
    lines.push(chalk.gray('使用: coolcarrot forum category <id> 查看分类'));
    return lines.join('\n');
  }

  /**
   * 格式化游戏列表
   */
  static games(games: GameInfo[]): string {
    const lines = [
      chalk.green.bold('🎮 游戏中心'),
      chalk.yellow('━━━━━━━━━━━━━━━━━━━━━━━━')
    ];
    games.forEach(g => {
      lines.push(`${chalk.cyan(g.id)}: ${chalk.white.bold(g.name)}`);
      if (g.description) {
        lines.push(`   ${chalk.gray(g.description)}`);
      }
      lines.push(`   ${chalk.blue.underline(g.url)}`);
      lines.push('');
    });
    lines.push(chalk.yellow('━━━━━━━━━━━━━━━━━━━━━━━━'));
    return lines.join('\n');
  }

  /**
   * 格式化编程语言
   */
  static programs(programs: ProgramInfo[]): string {
    const lines = [
      chalk.blue.bold('💻 编程语言'),
      chalk.yellow('━━━━━━━━━━━━━━━━━━━━━━━━')
    ];
    programs.forEach(p => {
      lines.push(`${chalk.cyan(p.id)}: ${chalk.white.bold(p.name)}`);
      if (p.description) {
        lines.push(`   ${chalk.gray(p.description)}`);
      }
      lines.push(`   ${chalk.blue.underline(p.url)}`);
      lines.push('');
    });
    lines.push(chalk.yellow('━━━━━━━━━━━━━━━━━━━━━━━━'));
    return lines.join('\n');
  }

  /**
   * 格式化 DJI 产品
   */
  static djiProducts(products: any[]): string {
    const lines = [
      chalk.red.bold('🚁 DJI 产品'),
      chalk.yellow('━━━━━━━━━━━━━━━━━━━━━━━━')
    ];
    products.forEach(p => {
      lines.push(`${chalk.cyan(p.id)}: ${chalk.white.bold(p.name)}`);
      lines.push(`   ${chalk.gray(p.type)}`);
      lines.push('');
    });
    lines.push(chalk.yellow('━━━━━━━━━━━━━━━━━━━━━━━━'));
    return lines.join('\n');
  }

  /**
   * 格式化错误
   */
  static error(message: string): string {
    return chalk.red.bold(`❌ 错误: ${message}`);
  }

  /**
   * 格式化成功
   */
  static success(message: string): string {
    return chalk.green.bold(`✅ ${message}`);
  }

  /**
   * 格式化警告
   */
  static warning(message: string): string {
    return chalk.yellow.bold(`⚠️ ${message}`);
  }

  /**
   * 格式化信息
   */
  static info(message: string): string {
    return chalk.blue(`ℹ️ ${message}`);
  }
}
