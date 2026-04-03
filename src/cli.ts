/**
 * CLI 入口
 */
import { Command } from 'commander';
import chalk from 'chalk';
import { api } from './api';
import { Formatter } from './formatter';
import { debugTool } from './debugger';

const program = new Command();

program
  .name('coolcarrot')
  .description('coolcarrot.best CLI - 胡宸鸣的个人网站命令行工具')
  .version('1.0.0');

// 公告命令
program
  .command('announcement')
  .alias('a')
  .description('获取网站公告')
  .action(async () => {
    try {
      const response = await api.getAnnouncement();
      if (response.success && response.announcement) {
        console.log(Formatter.announcement(response.announcement));
      } else {
        console.log(Formatter.error(response.error || '获取公告失败'));
      }
    } catch (err) {
      console.log(Formatter.error(`请求失败: ${err}`));
    }
  });

// 论坛命令
const forumCmd = program
  .command('forum')
  .alias('f')
  .description('论坛相关操作');

forumCmd
  .command('list')
  .description('列出论坛分类')
  .action(() => {
    const categories = api.getForumCategories();
    console.log(Formatter.forumCategories(categories));
  });

forumCmd
  .command('category <id>')
  .description('查看分类详情')
  .action((id: string) => {
    const url = api.buildUrl(`/forum/category.php?id=${id}`);
    console.log(Formatter.info(`论坛分类 URL: ${url}`));
    console.log(Formatter.info('请在浏览器中打开查看'));
  });

forumCmd
  .command('topic <id>')
  .description('查看帖子详情')
  .action((id: string) => {
    const url = api.buildUrl(`/forum/topic.php?id=${id}`);
    console.log(Formatter.info(`帖子 URL: ${url}`));
    console.log(Formatter.info('请在浏览器中打开查看'));
  });

forumCmd
  .command('search <query>')
  .description('搜索论坛')
  .action((query: string) => {
    const url = api.buildUrl(`/forum/search.php?q=${encodeURIComponent(query)}`);
    console.log(Formatter.info(`搜索 URL: ${url}`));
    console.log(Formatter.info('请在浏览器中打开查看'));
  });

// 游戏命令
program
  .command('games')
  .alias('g')
  .description('游戏中心')
  .action(() => {
    const games = api.getGames();
    console.log(Formatter.games(games));
  });

// 编程命令
program
  .command('program')
  .alias('p')
  .description('编程语言')
  .action(() => {
    const programs = api.getPrograms();
    console.log(Formatter.programs(programs));
  });

// DJI 命令
program
  .command('dji')
  .alias('d')
  .description('DJI 产品')
  .action(() => {
    const products = api.getDJIProducts();
    console.log(Formatter.djiProducts(products));
  });

// 仓鼠命令
program
  .command('hamster')
  .alias('h')
  .description('鼠条🐹')
  .action(() => {
    const url = api.buildUrl('/hamster/hamster.html');
    console.log(chalk.yellow.bold('🐹 鼠条'));
    console.log(chalk.yellow('━━━━━━━━━━━━━━━━━━━━━━━━'));
    console.log(chalk.white('一只可爱的紫仓仓鼠'));
    console.log(chalk.white('最喜欢吃面包虫干'));
    console.log('');
    console.log(chalk.blue.underline(url));
    console.log(chalk.yellow('━━━━━━━━━━━━━━━━━━━━━━━━'));
  });

// 用户命令
program
  .command('me')
  .description('获取当前用户信息')
  .action(async () => {
    try {
      const response = await api.getUserInfo();
      if (response.success && response.user) {
        console.log(Formatter.userInfo(response.user));
      } else {
        console.log(Formatter.warning(response.message || '未登录'));
      }
    } catch (err) {
      console.log(Formatter.error(`请求失败: ${err}`));
    }
  });

// 登录命令
program
  .command('login')
  .description('登录账号')
  .requiredOption('-u, --username <username>', '用户名/邮箱/手机号')
  .requiredOption('-p, --password <password>', '密码')
  .action(async (options) => {
    try {
      console.log(Formatter.info('正在登录...'));
      const response = await api.login(options.username, options.password);
      if (response.success) {
        console.log(Formatter.success('登录成功'));
        if (response.user) {
          console.log(Formatter.userInfo(response.user));
        }
      } else {
        console.log(Formatter.error(response.message || '登录失败'));
        console.log(Formatter.info('注意: 如果启用了验证码，需要图形验证码支持'));
      }
    } catch (err) {
      console.log(Formatter.error(`登录失败: ${err}`));
    }
  });

// 登出命令
program
  .command('logout')
  .description('登出账号')
  .action(async () => {
    try {
      await api.logout();
      console.log(Formatter.success('已登出'));
    } catch (err) {
      console.log(Formatter.error(`登出失败: ${err}`));
    }
  });

// 通知命令
program
  .command('notifications')
  .alias('n')
  .description('通知列表')
  .option('-l, --limit <number>', '限制数量', '10')
  .action(async (options) => {
    try {
      const response = await api.getNotifications(parseInt(options.limit));
      if (response.success && response.data) {
        console.log(Formatter.notifications(response.data));
      } else {
        console.log(Formatter.warning(response.message || '未登录或无通知'));
      }
    } catch (err) {
      console.log(Formatter.error(`请求失败: ${err}`));
    }
  });

// 未读通知数
program
  .command('unread')
  .description('未读通知数量')
  .action(async () => {
    try {
      const response = await api.getUnreadCount();
      if (response.success) {
        const count = response.count || 0;
        if (count > 0) {
          console.log(chalk.green.bold(`🔔 您有 ${count} 条未读通知`));
        } else {
          console.log(chalk.gray('📭 暂无未读通知'));
        }
      } else {
        console.log(Formatter.warning(response.message || '未登录'));
      }
    } catch (err) {
      console.log(Formatter.error(`请求失败: ${err}`));
    }
  });

// 打开网站
program
  .command('open')
  .description('在浏览器中打开网站')
  .action(() => {
    const url = 'https://coolcarrot.best';
    console.log(Formatter.info(`正在打开: ${url}`));
    // 使用系统默认浏览器打开
    const { exec } = require('child_process');
    const platform = process.platform;
    const cmd = platform === 'darwin' ? 'open' : platform === 'win32' ? 'start' : 'xdg-open';
    exec(`${cmd} ${url}`);
  });

// 调试命令
const debugCmd = program
  .command('debug')
  .alias('dbg')
  .description('调试和诊断工具');

// 测试所有 API
debugCmd
  .command('api')
  .description('测试所有公开 API')
  .action(async () => {
    console.log(chalk.blue.bold('🔍 开始测试所有 API...'));
    console.log(chalk.gray('这可能需要一些时间...\n'));
    
    try {
      const results = await debugTool.testPublicAPIs();
      
      console.log(chalk.yellow.bold('📊 测试结果:'));
      console.log(chalk.yellow('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━'));
      
      let passed = 0;
      let failed = 0;
      
      results.forEach((result, index) => {
        const status = result.success ? chalk.green('✅') : chalk.red('❌');
        const time = chalk.gray(`${result.responseTime}ms`);
        const name = (result as any).name || result.endpoint;
        const statusCode = result.success ? chalk.green(result.status) : chalk.red(result.status);
        
        console.log(`${status} ${name}`);
        console.log(`   状态: ${statusCode} | 响应: ${time}`);
        
        if (result.success) {
          passed++;
        } else {
          failed++;
          if (result.error) {
            console.log(`   错误: ${chalk.red(result.error)}`);
          }
        }
      });
      
      console.log(chalk.yellow('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━'));
      console.log(chalk.green(`✅ 通过: ${passed}`));
      console.log(chalk.red(`❌ 失败: ${failed}`));
      console.log(chalk.blue(`📈 成功率: ${Math.round((passed / results.length) * 100)}%`));
      
    } catch (err) {
      console.log(Formatter.error(`测试失败: ${err}`));
    }
  });

// Bug 诊断
debugCmd
  .command('bug <feature>')
  .description('诊断功能 bug (可用: announcement, auth, forum, user, notification, all)')
  .action(async (feature: string) => {
    console.log(chalk.blue.bold(`🔍 诊断功能: ${feature}`));
    console.log(chalk.gray('正在检查...\n'));
    
    try {
      const reports = await debugTool.checkFeatureBugs(feature);
      
      reports.forEach(report => {
        const icon = report.status === 'ok' ? chalk.green('✅') : 
                     report.status === 'warning' ? chalk.yellow('⚠️') : chalk.red('❌');
        
        console.log(`${icon} ${chalk.white.bold(report.feature)}`);
        console.log(`   状态: ${report.status.toUpperCase()}`);
        console.log(`   消息: ${report.message}`);
        
        if (report.details) {
          console.log(`   详情: ${chalk.gray(report.details)}`);
        }
        if (report.suggestion) {
          console.log(`   建议: ${chalk.cyan(report.suggestion)}`);
        }
        console.log('');
      });
      
    } catch (err) {
      console.log(Formatter.error(`诊断失败: ${err}`));
    }
  });

// 测试单个端点
debugCmd
  .command('test <endpoint>')
  .description('测试单个 API 端点')
  .option('-m, --method <method>', 'HTTP 方法', 'GET')
  .action(async (endpoint: string, options) => {
    console.log(chalk.blue.bold(`🔍 测试端点: ${endpoint}`));
    console.log(chalk.gray(`方法: ${options.method}\n`));
    
    try {
      const result = await debugTool.testEndpoint(endpoint, options.method);
      
      console.log(chalk.yellow.bold('📊 测试结果:'));
      console.log(chalk.yellow('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━'));
      console.log(`端点: ${chalk.white(result.endpoint)}`);
      console.log(`状态: ${result.success ? chalk.green(result.status) : chalk.red(result.status)}`);
      console.log(`响应时间: ${chalk.gray(result.responseTime + 'ms')}`);
      
      if (result.success) {
        console.log(`\n${chalk.green.bold('响应数据:')}`);
        console.log(chalk.gray(JSON.stringify(result.data, null, 2).substring(0, 1000)));
      } else {
        console.log(`\n${chalk.red.bold('错误:')}`);
        console.log(chalk.red(result.error || 'Unknown error'));
      }
      
      console.log(chalk.yellow('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━'));
      
    } catch (err) {
      console.log(Formatter.error(`测试失败: ${err}`));
    }
  });

// 网站健康检查
debugCmd
  .command('health')
  .alias('check')
  .description('网站健康检查')
  .action(async () => {
    console.log(chalk.blue.bold('🏥 网站健康检查'));
    console.log(chalk.gray('正在检查网站各项功能...\n'));
    
    const startTime = Date.now();
    
    try {
      // 检查所有功能
      const reports = await debugTool.checkFeatureBugs('all');
      
      console.log(chalk.yellow.bold('📊 健康检查报告:'));
      console.log(chalk.yellow('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n'));
      
      const ok = reports.filter(r => r.status === 'ok').length;
      const warning = reports.filter(r => r.status === 'warning').length;
      const error = reports.filter(r => r.status === 'error').length;
      
      reports.forEach(report => {
        const icon = report.status === 'ok' ? chalk.green('✅') : 
                     report.status === 'warning' ? chalk.yellow('⚠️') : chalk.red('❌');
        console.log(`${icon} ${chalk.white(report.feature.padEnd(15))} ${report.status.toUpperCase().padEnd(8)} ${report.message}`);
      });
      
      const totalTime = Date.now() - startTime;
      
      console.log(chalk.yellow('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━'));
      console.log(chalk.green(`✅ 正常: ${ok}`));
      console.log(chalk.yellow(`⚠️ 警告: ${warning}`));
      console.log(chalk.red(`❌ 错误: ${error}`));
      console.log(chalk.blue(`⏱️  检查耗时: ${totalTime}ms`));
      
      if (error === 0 && warning === 0) {
        console.log(chalk.green.bold('\n🎉 网站状态良好！'));
      } else if (error === 0) {
        console.log(chalk.yellow.bold('\n⚠️ 网站有一些小问题，但基本可用'));
      } else {
        console.log(chalk.red.bold('\n❌ 网站存在问题，需要修复'));
      }
      
    } catch (err) {
      console.log(Formatter.error(`健康检查失败: ${err}`));
    }
  });

program.parse();
