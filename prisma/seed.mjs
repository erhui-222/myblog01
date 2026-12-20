import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const SAMPLE_POSTS = [
  {
    title: "你好，这是我的第一篇博客",
    slug: "hello-my-first-post",
    summary: "记录下来，就是最好的开始。聊聊这个博客是怎么搭起来的，以及我为什么想写点东西。",
    status: "published",
    content: `# 你好，世界

欢迎来到我的个人博客！这是第一篇文章，用来记录博客从零到一的过程。

## 为什么写博客

写作是一种整理思绪的方式。把脑子里零散的想法变成文字，这个过程本身就很有价值。

- 记录学到的东西
- 分享踩过的坑
- 留下成长的痕迹

## 这个博客用了什么

前端和后端用的是 **Next.js**，数据库用 SQLite，文章用 Markdown 写。

\`\`\`js
console.log(" Hello, blog! ");
\`\`\`

> 种一棵树最好的时间是十年前，其次是现在。

后续我会在这里分享更多内容，敬请期待。`,
  },
  {
    title: "用 Next.js 搭建个人博客的完整思路",
    slug: "build-blog-with-nextjs",
    summary: "从技术选型到数据库设计，再到页面实现和部署，一篇讲清个人博客的搭建流程。",
    status: "published",
    content: `# 用 Next.js 搭建个人博客

这篇记录一下搭建博客时的整体思路。

## 技术选型

我选了 Next.js 全栈框架，一套代码搞定前后端。搭配 Tailwind CSS 做样式，Prisma 操作 SQLite 数据库。

## 结构设计

博客分成两个端：

1. **用户端** — 首页、文章详情、关于我
2. **管理后台** — 登录、仪表盘、文章管理

## 数据库

三张表就够用了：管理员表、文章表、设置表。

| 表 | 用途 |
| --- | --- |
| Admin | 存管理员账号密码 |
| Post | 存文章内容 |
| Setting | 存站点配置 |

## 写在最后

技术选型没有银弹，适合自己的才是最好的。`,
  },
  {
    title: "草稿：关于写作的一些思考",
    slug: "draft-thoughts-on-writing",
    summary: "这是一篇草稿，用来演示后台的草稿状态管理。",
    status: "draft",
    content: `# 关于写作的一些思考

这篇还在整理中，暂时不公开发布。

写作的难点不在于打字，而在于把模糊的想法变清晰。`,
  },
];

async function main() {
  const passwordHash = await bcrypt.hash("admin123", 10);
  const admin = await prisma.admin.upsert({
    where: { username: "admin" },
    update: {},
    create: { username: "admin", passwordHash },
  });

  for (const post of SAMPLE_POSTS) {
    await prisma.post.upsert({
      where: { slug: post.slug },
      update: {},
      create: {
        ...post,
        authorId: admin.id,
        publishedAt: post.status === "published" ? new Date() : null,
      },
    });
  }

  await prisma.setting.upsert({
    where: { key: "about" },
    update: {},
    create: {
      key: "about",
      value: `## 关于我

你好！我是这个博客的主人，一名热爱分享的开发者。

平时关注 Web 开发、产品设计和效率工具。喜欢把复杂的东西讲简单，把踩过的坑记录下来。

### 我感兴趣的方向

- 前端工程化与全栈开发
- 产品思维与用户体验
- 阅读与写作

### 联系方式

欢迎通过留言或邮件与我交流。慢慢来，比较快。`,
    },
  });

  console.log("数据初始化完成：管理员 admin / admin123，3 篇示例文章，关于我内容");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
